import summary from './customer-segments.json'

/** [days since last purchase, net spend, orders, index into segments] */
export type CustomerPoint = [number, number, number, number]
export type Segment = Omit<(typeof summary.segments)[number], 'again60' | 'again90'> & {
  again60: [number, number]
  again90: [number, number]
}

export const segments = summary.segments as Segment[]
export const totals = { customers: summary.customers, net: summary.net, topShare: summary.topShare }

export const groups = [
  { name: 'Win back', members: ["Can't Lose Them", 'At Risk'] },
  { name: 'Protect', members: ['Champions', 'Loyal Customers'] },
  { name: 'Grow', members: ['Potential Loyalists', 'New Customers'] },
  { name: 'Watch', members: ['Needs Attention', 'About to Sleep'] },
  { name: 'Spend lightly', members: ['Hibernating', 'Lost'] },
].map((group) => {
  const list = segments.filter((s) => group.members.includes(s.name))
  return {
    ...group,
    customers: list.reduce((t, s) => t + s.customers, 0),
    spend: list.reduce((t, s) => t + s.spend, 0),
  }
})

/** Group index for each segment, in the same order as `segments`. */
export const groupOf = segments.map((s) => groups.findIndex((g) => g.members.includes(s.name)))

/** What to do about each segment, and what to keep in mind. From the project's decision memo. */
export const advice: Record<string, { act: string; know: string }> = {
  "Can't Lose Them": {
    act: 'Call the top ten accounts first. They hold 33% of this group’s spend.',
    know: '17% to 33% came back within 60 days at four past dates, so test any offer against a control group.',
  },
  'At Risk': {
    act: 'Send a reminder, and test a small incentive against no incentive.',
    know: 'They spent less than Can’t Lose Them, so save the personal calls for that group.',
  },
  Champions: {
    act: 'Offer early access and reliable stock. Do not discount by default.',
    know: 'The data has no margin, so it cannot show what a discount would cost.',
  },
  'Loyal Customers': {
    act: 'Keep service steady and watch for orders slowing down.',
    know: 'Many customers here are wholesalers, so loyalty may mean a shop restocking on schedule.',
  },
  'Potential Loyalists': {
    act: 'Suggest products that go with past orders.',
    know: '310 of the 338 already have two or more orders, so the goal is a regular habit.',
  },
  'New Customers': {
    act: 'Give them a simple reason to place a second order.',
    know: '205 of the 245 have ordered only once.',
  },
  'Needs Attention': {
    act: 'Send product recommendations and a reminder.',
    know: 'They sit in the middle on recency, so a win back offer would be early.',
  },
  'About to Sleep': {
    act: 'Send a reminder. Do not spend win back effort here yet.',
    know: 'Most have ordered once and spent little.',
  },
  Hibernating: {
    act: 'Use low cost messages only.',
    know: 'Their last purchase was over a year old on average when the data ends.',
  },
  Lost: {
    act: 'Leave them out of expensive campaigns unless they respond.',
    know: 'Some still return: 6% to 13% bought again within 90 days at four past dates.',
  },
}

export const count = (n: number) => n.toLocaleString('en-GB')
export const pounds = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`
export const percent = (n: number) => `${(n * 100).toFixed(1)}%`
