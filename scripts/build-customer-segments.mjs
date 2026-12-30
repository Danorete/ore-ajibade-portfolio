// Rebuilds the data behind /projects/customer-segments from the AI-RFM-Dashboard repo.
// Usage: node scripts/build-customer-segments.mjs ../AI-RFM-Dashboard
// Customer IDs are dropped. The script stops if the totals no longer match the published figures.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const source = process.argv[2]
assert(source, 'Pass the path to the AI-RFM-Dashboard repo.')

function readCsv(file) {
  const [head, ...rows] = readFileSync(join(source, file), 'utf8').trim().split(/\r?\n/)
  const keys = head.split(',')
  return rows.map((row) => {
    const cells = row.split(',')
    assert.equal(cells.length, keys.length, `Unexpected comma in ${file}: ${row}`)
    return Object.fromEntries(keys.map((key, i) => [key, cells[i]]))
  })
}

const customers = readCsv('rfm_results.csv').map((c) => ({
  recency: Number(c.Recency),
  spend: Math.round(Number(c.Monetary) * 100) / 100,
  orders: Number(c.Frequency),
  segment: c.Segment,
}))
const sum = (list) => list.reduce((total, c) => total + Math.round(c.spend * 100), 0) / 100
const net = sum(customers)
const bySpend = [...customers].sort((a, b) => b.spend - a.spend)
const topCount = Math.ceil(customers.length * 0.2)

const backtest = readCsv('validation/backtest.csv').filter((r) => r.Version.startsWith('v2'))
const kept = Object.fromEntries(
  readCsv('validation/stability.csv').map((r) => [r.Segment, Number(r.Kept)]),
)
const range = (name, column) => {
  // The file stores rates to four decimals. Go back to whole customers so nothing is rounded twice.
  const values = backtest
    .filter((r) => r.Group === name)
    .map((r) => (Math.round(Number(r[column]) * Number(r.Customers)) / Number(r.Customers)) * 100)
  assert.equal(values.length, 4, `Expected four past dates for ${name}`)
  return [Math.round(Math.min(...values)), Math.round(Math.max(...values))]
}

const segments = [...new Set(customers.map((c) => c.segment))]
  .map((name) => {
    const members = customers.filter((c) => c.segment === name)
    const mean = (key) => members.reduce((t, c) => t + c[key], 0) / members.length
    const spend = sum(members)
    return {
      name,
      customers: members.length,
      spend,
      customerShare: members.length / customers.length,
      spendShare: spend / net,
      averageSpend: spend / members.length,
      averageOrders: mean('orders'),
      averageRecency: mean('recency'),
      again60: range(name, 'Bought within 60 days'),
      again90: range(name, 'Bought within 90 days'),
      kept90: kept[name],
    }
  })
  .sort((a, b) => b.spend - a.spend)

const summary = {
  customers: customers.length,
  net,
  topShare: sum(bySpend.slice(0, topCount)) / net,
  segments,
}

const pick = (name) => segments.find((s) => s.name === name)
const lapsed = [pick("Can't Lose Them"), pick('At Risk')]
const topTen = bySpend.filter((c) => c.segment === "Can't Lose Them").slice(0, 10)
assert.equal(summary.customers, 5837)
assert.equal(net, 16382628.02)
assert.equal((summary.topShare * 100).toFixed(1), '76.6')
assert.equal(segments.length, 10)
assert.equal(lapsed[0].customers + lapsed[1].customers, 642)
assert.equal((lapsed[0].spend + lapsed[1].spend).toFixed(2), '1408066.46')
assert.equal(Math.round((sum(topTen) / lapsed[0].spend) * 100), 33)

const names = segments.map((s) => s.name)
const points = customers
  .sort((a, b) => a.recency - b.recency || a.spend - b.spend)
  .map((c) => [c.recency, c.spend, c.orders, names.indexOf(c.segment)])
writeFileSync('lib/customer-segments.json', JSON.stringify(summary, null, 2) + '\n')
writeFileSync('public/projects/customer-segments/customers.json', JSON.stringify(points) + '\n')
console.log(`${points.length} customers, £${net.toLocaleString('en-GB')}, ${segments.length} segments`)
