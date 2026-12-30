import type { Metadata } from 'next'
import { Outfit, Unbounded } from 'next/font/google'
import Link from 'next/link'
import { Actions } from '@/components/customer-segments/actions'
import { CountUp } from '@/components/customer-segments/count-up'
import { Explorer } from '@/components/customer-segments/explorer'
import { Scatter } from '@/components/customer-segments/scatter'
import styles from '@/components/customer-segments/customer-segments.module.css'
import { count, groupOf, percent, pounds, segments } from '@/lib/customer-segments'
import { profile } from '@/lib/data'

const display = Unbounded({ subsets: ['latin'], variable: '--font-unbounded' })
const text = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Customer Segments: Who to Win Back First | Ore Ajibade',
  description:
    'Case study: 5,837 customers of a UK online gift retailer, sorted by how recently, how often and how much they bought. Which to win back first, what I got wrong and how the segments held up.',
}

const REPO = 'https://github.com/Danorete/AI-RFM-Dashboard'
const DEMO = 'https://ore-rfm-dashboard.streamlit.app/'

const nav = [
  ['#finding', 'Finding'],
  ['#evidence', 'Evidence'],
  ['#action', 'Action'],
  ['#explore', 'Explore'],
  ['#correction', 'What I got wrong'],
  ['#method', 'Method'],
]

const corrections = [
  ['Net revenue', '£17,374,804', '£16,382,628'],
  ['Customers scored', '5,878', '5,837'],
  ['Revenue from the top 20%', '77.2%', '76.6%'],
  ['Customers to win back', '683', '642'],
  ['Their past spend', '£1.66M', '£1.41M'],
]

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function CustomerSegmentsPage() {
  const byReturn = [...segments].sort((a, b) => b.again90[1] - a.again90[1])
  const color = (name: string) =>
    `var(--group-${groupOf[segments.findIndex((s) => s.name === name)]})`

  return (
    <div className={`${styles.page} ${display.variable} ${text.variable}`}>
      <main id="main">
        <section id="finding">
          <div className={styles.hero}>
            <div className={styles.field}>
              <Link href="/#projects">Back to projects</Link>
              <p className={styles.what}>
                Customer segmentation of a UK online gift retailer, December 2009 to December 2011
              </p>
              <h1>
                <span className={styles.num}>
                  <CountUp value={642} />
                </span>{' '}
                customers went quiet.
              </h1>
              <p className={styles.say}>
                They had spent £1.41 million. When the data ends, their last purchase was about a
                year old on average. Start with the 219 who had ordered most.
              </p>
              <a href="#action" className={styles.go}>
                See who to contact first
              </a>
            </div>
            <div className={styles.right}>
              <nav aria-label="On this page">
                {nav.map(([href, label]) => (
                  <a key={href} href={href}>
                    {label}
                  </a>
                ))}
              </nav>
              <h2>Every dot is one customer</h2>
              <p>Higher means more spent. Further right means longer since the last purchase.</p>
              <Scatter label="Scatter plot of 5,837 customers by days since last purchase and net spend. The 642 win back customers sit at the upper right: high past spend, more than 186 days since the last purchase." />
            </div>
          </div>
          <dl className={styles.kpi}>
            <div>
              <dt>Net revenue</dt>
              <dd>£16.38M</dd>
            </div>
            <div>
              <dt>Customers scored</dt>
              <dd>5,837</dd>
            </div>
            <div>
              <dt>Of net revenue comes from the top 20%</dt>
              <dd>76.6%</dd>
            </div>
            <div>
              <dt>Of Champions bought again within 90 days, at four past dates</dt>
              <dd>69 to 80%</dd>
            </div>
          </dl>
        </section>

        <section id="evidence" className={styles.band}>
          <div className={styles.split}>
            <div className={styles.intro}>
              <h2>A few customers carry the business.</h2>
              <p>
                The top 20% bring in 76.6% of net revenue. The average Champion spent £8,902. The
                average Lost customer spent £223.
              </p>
              <p>
                That is why the 642 matter. They are 11.0% of customers, and they brought in 8.6% of
                net revenue before they went quiet.
              </p>
            </div>
            <div>
              <h3>Where the money comes from</h3>
              <p className={styles.note}>
                Pale bar: share of customers. Solid bar: share of net revenue.
              </p>
              <div className={styles.pairs}>
                {segments.map((s) => (
                  <div key={s.name}>
                    <span>{s.name}</span>
                    <span>
                      <i>
                        <b
                          style={{
                            width: `${s.customerShare * 118}%`,
                            background: color(s.name),
                            opacity: 0.4,
                          }}
                        />
                        <span className="sr-only">Customers </span>
                        {percent(s.customerShare)}
                      </i>
                      <i>
                        <b style={{ width: `${s.spendShare * 118}%`, background: color(s.name) }} />
                        <span className="sr-only">Net revenue </span>
                        {percent(s.spendShare)}
                      </i>
                    </span>
                  </div>
                ))}
              </div>
              <details className={styles.table}>
                <summary>See all 10 segments as a table</summary>
                <div tabIndex={0} role="region" aria-label="Segment table">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Segment</th>
                        <th scope="col">Customers</th>
                        <th scope="col">Net spend</th>
                        <th scope="col">Average spend</th>
                        <th scope="col">Average orders</th>
                        <th scope="col">Average days since last purchase</th>
                      </tr>
                    </thead>
                    <tbody>
                      {segments.map((s) => (
                        <tr key={s.name}>
                          <th scope="row">{s.name}</th>
                          <td>{count(s.customers)}</td>
                          <td>{pounds(s.spend)}</td>
                          <td>{pounds(s.averageSpend)}</td>
                          <td>{s.averageOrders.toFixed(1)}</td>
                          <td>{Math.round(s.averageRecency)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section id="action" className={styles.band}>
          <div className={styles.intro}>
            <h2>Five groups, five decisions.</h2>
            <p>Each group needs something different, and each recommendation has a limit.</p>
          </div>
          <Actions />
        </section>

        <section id="explore" className={styles.band}>
          <div className={styles.intro}>
            <h2>Check it yourself.</h2>
            <p>
              Filter the customers, or pick a segment to see who is in it. Every dot comes from the
              published results, without customer IDs.
            </p>
          </div>
          <Explorer />
        </section>

        <section id="correction" className={`${styles.band} ${styles.dark}`}>
          <div className={styles.split}>
            <div className={styles.intro}>
              <h2>What I got wrong</h2>
              <p>
                My first version removed the cancellation rows but kept the original sales, so
                cancelled orders still counted as revenue. One customer bought £77,184 of stock and
                cancelled it 16 minutes later. I had used them as my example of a valuable customer.
              </p>
              <p>
                In December 2026, a review I ran with an AI assistant found the error. It also found
                that customers with identical numbers could get different scores depending on their
                order in the file.
              </p>
              <p>
                I corrected both, added tests, and published the old and new figures together.
                Revenue had been overstated by 6.1%. The main finding held.
              </p>
            </div>
            <table className={styles.fixes}>
              <caption>Before and after the correction</caption>
              <thead>
                <tr>
                  <th scope="col">Figure</th>
                  <th scope="col">Before</th>
                  <th scope="col">After</th>
                </tr>
              </thead>
              <tbody>
                {corrections.map(([label, before, after]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>
                      <s>{before}</s>
                    </td>
                    <td>{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="validation" className={styles.band}>
          <div className={styles.split}>
            <div className={styles.intro}>
              <h2>Does it hold up?</h2>
              <p>
                Partly. I scored customers at four past dates, then checked who bought next. The
                segments lined up with later buying.
              </p>
              <p>
                The 10 segments were not clearly better at predicting it than my original 5 bands.
                What they add is a clear action for each group.
              </p>
              <p>
                Labels also go stale. Only 53.6% of customers kept the same one 90 days later, so
                the list needs a refresh before anyone uses it.
              </p>
            </div>
            <div>
              <h3>Who bought again within 90 days</h3>
              <p className={styles.note}>
                Each bar runs from the lowest to the highest of the four dates.
              </p>
              <div className={styles.ranges}>
                {byReturn.map((s) => (
                  <div key={s.name}>
                    <span>{s.name}</span>
                    <span>
                      <b
                        style={{
                          left: `${s.again90[0]}%`,
                          width: `${s.again90[1] - s.again90[0]}%`,
                          background: color(s.name),
                        }}
                      />
                      <i
                        style={
                          s.again90[1] > 60
                            ? { right: `${100 - s.again90[0]}%` }
                            : { left: `${s.again90[1]}%` }
                        }
                      >
                        {s.again90[0]} to {s.again90[1]}%
                      </i>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="method" className={styles.band}>
          <div className={styles.split}>
            <div className={styles.intro}>
              <h2>How it was done</h2>
              <p>
                Python and pandas for the analysis, with automated tests on GitHub. This page reads
                the same results file as the Streamlit demo.
              </p>
              <ul className={styles.links}>
                <li>
                  <a href={REPO} {...external}>
                    Code
                  </a>
                </li>
                <li>
                  <a href={`${REPO}/blob/main/RFM_Decision_Memo.md`} {...external}>
                    Decision memo
                  </a>
                </li>
                <li>
                  <a href={DEMO} {...external}>
                    Streamlit demo with AI summaries
                  </a>
                </li>
              </ul>
            </div>
            <div className={styles.method}>
              <details>
                <summary>How RFM works</summary>
                <p>
                  Each customer gets three measures: recency (days since the last purchase),
                  frequency (number of orders) and monetary value (purchases minus cancellations).
                  Each is scored from 1 to 5 against the other customers.
                </p>
                <p>
                  The segment comes from the recency score compared with the average of the other
                  two. That separates a big customer who stopped buying from a new customer with one
                  small order.
                </p>
              </details>
              <details>
                <summary>How the data was cleaned</summary>
                <p>
                  The raw file has 1,067,371 records. After removing records with no customer ID,
                  exact duplicates, unusable lines and customers with no net spend, 796,870 remain,
                  covering 5,837 customers.
                </p>
              </details>
              <details>
                <summary>What this cannot tell you</summary>
                <ul>
                  <li>Whether a campaign would work. None has been run.</li>
                  <li>Profit. The data has revenue but no costs.</li>
                  <li>
                    Who is a wholesaler. Many of these customers are, and one may need a call about
                    price or stock instead of a coupon.
                  </li>
                  <li>
                    Which sale a cancellation belongs to. A cancelled order lowers spend but still
                    counts as an order.
                  </li>
                </ul>
              </details>
              <details>
                <summary>Where the data comes from</summary>
                <p>
                  Chen, D. (2019),{' '}
                  <a href="https://doi.org/10.24432/C5CG6D" {...external}>
                    Online Retail II
                  </a>
                  , UCI Machine Learning Repository, licensed under{' '}
                  <a href="https://creativecommons.org/licenses/by/4.0/" {...external}>
                    CC BY 4.0
                  </a>
                  . I cleaned the records, combined them by customer and scored the results.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <p>{profile.name}</p>
        <Link href="/#projects">See my other projects</Link>
        <Link href="/#contact">Get in touch</Link>
      </footer>
    </div>
  )
}
