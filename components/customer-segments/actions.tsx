'use client'

import { useEffect, useRef, useState } from 'react'
import { count, groups, pounds } from '@/lib/customer-segments'
import { Scatter } from './scatter'
import styles from './customer-segments.module.css'

const steps = [
  {
    title: 'Ten calls come first.',
    act: 'Ten accounts hold 33% of what the 219 Can’t Lose Them customers spent. Call those ten, then send the 423 At Risk customers a reminder.',
    know: 'Some will come back without a campaign. At four past dates, 17% to 33% of Can’t Lose Them customers bought again within 60 days, so any offer needs a control group.',
  },
  {
    title: 'Do not discount Champions by default.',
    act: 'Champions and Loyal Customers bring in 85.0% of net revenue. Give them reliable stock and early access first.',
    know: '69% to 80% of Champions bought again within 90 days at four past dates. The data has no margin, so it cannot show what a discount would cost.',
  },
  {
    title: 'Aim for the next order.',
    act: 'New Customers need a second order. Most Potential Loyalists already have two, so suggest products that go with what they bought.',
    know: 'These labels are meant to change. Only about 1 in 20 of these customers kept the same one 90 days later.',
  },
  {
    title: 'A reminder is enough for now.',
    act: 'These customers sit in the middle on recency. Send product recommendations and hold the win back offers.',
    know: 'Check them again when the segments are refreshed. They can move either way.',
  },
  {
    title: 'Keep expensive campaigns away.',
    act: 'Together, Hibernating and Lost customers brought in 3.6% of net revenue. Stick to low cost messages.',
    know: 'They are not all gone. 6% to 13% of Lost customers still bought again within 90 days at four past dates.',
  },
]

export function Actions() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: '-62% 0px -37% 0px' },
    )
    for (const item of list.current?.children ?? []) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.story}>
      <div className={styles.stage}>
        <Scatter
          focus={active}
          label={`Scatter plot of customers with the ${groups[active].name} group highlighted: ${count(groups[active].customers)} customers.`}
        />
      </div>
      <ol className={styles.steps} ref={list}>
        {steps.map((step, i) => (
          <li key={step.title} data-step={i}>
            <p className={styles.group}>
              <i style={{ background: `var(--group-${i})` }} />
              {groups[i].name}
            </p>
            <h3>{step.title}</h3>
            <p className={styles.size}>
              {count(groups[i].customers)} customers, {pounds(groups[i].spend)} net spend
            </p>
            <p>{step.act}</p>
            <p className={styles.know}>{step.know}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
