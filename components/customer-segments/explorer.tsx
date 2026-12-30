'use client'

import { useMemo, useRef, useState } from 'react'
import {
  advice,
  count,
  groupOf,
  groups,
  percent,
  pounds,
  segments,
  totals,
} from '@/lib/customer-segments'
import { Scatter } from './scatter'
import { useCustomers } from './use-customers'
import styles from './customer-segments.module.css'

const start = { groups: groups.map(() => true), days: 739, orders: 1, spend: 0 }
/** The slider runs from 0 to 50 on a log scale, so small customers stay reachable. */
const minimumSpend = (step: number) => (step === 0 ? 0 : 10 ** (step / 10))

type Filters = typeof start

function FilterFields({
  id,
  filters,
  onChange,
}: {
  id: string
  filters: Filters
  onChange: (next: Filters) => void
}) {
  return (
    <>
      <fieldset>
        <legend>Show</legend>
        {groups.map((group, i) => (
          <label key={group.name} htmlFor={`${id}-group-${i}`} className={styles.check}>
            <input
              id={`${id}-group-${i}`}
              type="checkbox"
              checked={filters.groups[i]}
              onChange={(event) =>
                onChange({
                  ...filters,
                  groups: filters.groups.map((on, j) => (j === i ? event.target.checked : on)),
                })
              }
            />
            <i style={{ background: `var(--group-${i})` }} />
            {group.name}
            <span>{count(group.customers)}</span>
          </label>
        ))}
      </fieldset>
      <label htmlFor={`${id}-days`} className={styles.slider}>
        Last purchase within {count(filters.days)} {filters.days === 1 ? 'day' : 'days'}
        <input
          id={`${id}-days`}
          type="range"
          min={1}
          max={739}
          value={filters.days}
          onChange={(event) => onChange({ ...filters, days: Number(event.target.value) })}
        />
      </label>
      <label htmlFor={`${id}-orders`} className={styles.slider}>
        Orders: at least {filters.orders}
        <input
          id={`${id}-orders`}
          type="range"
          min={1}
          max={50}
          value={filters.orders}
          onChange={(event) => onChange({ ...filters, orders: Number(event.target.value) })}
        />
      </label>
      <label htmlFor={`${id}-spend`} className={styles.slider}>
        Net spend: at least {pounds(minimumSpend(filters.spend))}
        <input
          id={`${id}-spend`}
          type="range"
          min={0}
          max={50}
          value={filters.spend}
          aria-valuetext={pounds(minimumSpend(filters.spend))}
          onChange={(event) => onChange({ ...filters, spend: Number(event.target.value) })}
        />
      </label>
      <button type="button" className={styles.outline} onClick={() => onChange(start)}>
        Reset filters
      </button>
    </>
  )
}

export function Explorer() {
  const { points, failed } = useCustomers()
  const [filters, setFilters] = useState(start)
  const [picked, setPicked] = useState<number | null>(null)
  const sheet = useRef<HTMLDialogElement>(null)

  const visible = useMemo(
    () =>
      points?.filter(
        ([days, spend, orders, segment]) =>
          filters.groups[groupOf[segment]] &&
          days <= filters.days &&
          orders >= filters.orders &&
          spend >= minimumSpend(filters.spend),
      ) ?? null,
    [points, filters],
  )
  const spend = visible?.reduce((total, p) => total + p[1], 0) ?? 0
  const changed = [
    filters.groups.some((on) => !on),
    filters.days !== start.days,
    filters.orders !== start.orders,
    filters.spend !== start.spend,
  ].filter(Boolean).length
  const detail = segments[picked ?? segments.findIndex((s) => s.name === "Can't Lose Them")]

  return (
    <div className={styles.explorer}>
      <div className={styles.filters}>
        <FilterFields id="side" filters={filters} onChange={setFilters} />
      </div>

      <div className={styles.view}>
        <div className={styles.viewhead}>
          <p aria-live="polite">
            {!visible
              ? failed
                ? 'Customers did not load.'
                : 'Loading customers…'
              : visible.length === 0
                ? 'No customers match these filters. Reset them to start over.'
                : `Showing ${count(visible.length)} of ${count(totals.customers)} customers, ${pounds(spend)} net revenue`}
          </p>
          <button
            type="button"
            className={`${styles.outline} ${styles.opensheet}`}
            onClick={() => sheet.current?.showModal()}
          >
            Filters{changed > 0 && ` (${changed} on)`}
          </button>
        </div>
        <Scatter
          visible={visible}
          segment={picked}
          label="Scatter plot of the filtered customers by days since last purchase and net spend. The count above the chart updates with the filters."
        />
      </div>

      <div className={styles.detail}>
        <h3>{detail.name}</h3>
        <p className={styles.big}>{pounds(detail.spend)}</p>
        <p>net spend from {count(detail.customers)} customers</p>
        <dl>
          <div>
            <dt>Average spend</dt>
            <dd>{pounds(detail.averageSpend)}</dd>
          </div>
          <div>
            <dt>Average orders</dt>
            <dd>{detail.averageOrders.toFixed(1)}</dd>
          </div>
          <div>
            <dt>Average days since last purchase</dt>
            <dd>{Math.round(detail.averageRecency)}</dd>
          </div>
        </dl>
        <p>
          <b>Do this:</b> {advice[detail.name].act}
        </p>
        <p>
          <b>Know this:</b> {advice[detail.name].know}
        </p>
        <h4>Pick a segment</h4>
        <ul>
          {segments.map((segment, i) => (
            <li key={segment.name}>
              <button
                type="button"
                aria-pressed={picked === i}
                onClick={() => setPicked(picked === i ? null : i)}
              >
                <span>{segment.name}</span>
                <span className={styles.mini} aria-hidden="true">
                  <b
                    style={{
                      width: `${(segment.spendShare / segments[0].spendShare) * 100}%`,
                      background: `var(--group-${groupOf[i]})`,
                    }}
                  />
                </span>
                <span>{percent(segment.spendShare)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className={styles.note}>Bars and figures show share of net revenue.</p>
      </div>

      <dialog
        ref={sheet}
        className={styles.sheet}
        aria-label="Filters"
        onClick={(event) => event.target === event.currentTarget && sheet.current?.close()}
      >
        <div>
          <FilterFields id="sheet" filters={filters} onChange={setFilters} />
          <button type="button" className={styles.solid} onClick={() => sheet.current?.close()}>
            Show {visible ? count(visible.length) : ''} customers
          </button>
        </div>
      </dialog>
    </div>
  )
}
