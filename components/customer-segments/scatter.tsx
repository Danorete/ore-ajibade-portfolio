'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { count, groupOf, groups, pounds, segments, type CustomerPoint } from '@/lib/customer-segments'
import { useCustomers } from './use-customers'
import styles from './customer-segments.module.css'

type Props = {
  label: string
  /** Fade every group except this one. */
  focus?: number | null
  /** Fade every segment except this one. */
  segment?: number | null
  /** Draw only these customers. */
  visible?: CustomerPoint[] | null
}

type Tip = { x: number; y: number; point: CustomerPoint }

const SPEND_TICKS = [10, 100, 1000, 10000, 100000]
/** Where each group's label sits: days, then pounds. */
const LABELS = [
  [400, 95000],
  [75, 230000],
  [8, 11],
  [195, 11],
  [560, 11],
]
const FADED = 0.14

function scales(width: number, height: number) {
  const left = 50
  const right = width - 6
  const top = 8
  const bottom = height - 46
  return {
    left,
    right,
    bottom,
    small: right - left < 500,
    x: (days: number) => left + ((right - left) * days) / 745,
    y: (spend: number) => bottom - ((bottom - top) * (Math.log10(spend) - 0.2)) / 5.65,
  }
}

function draw(
  canvas: HTMLCanvasElement,
  points: CustomerPoint[],
  strength: number[],
  segment: number | null,
) {
  const { width, height } = canvas.getBoundingClientRect()
  const ratio = window.devicePixelRatio || 1
  const context = canvas.getContext('2d')
  if (!context || !width || !height) return
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  context.scale(ratio, ratio)

  const css = getComputedStyle(canvas)
  const token = (name: string) => css.getPropertyValue(name).trim()
  const colors = groups.map((_, i) => token(`--group-${i}`))
  const font = css.fontFamily
  const { left, right, bottom, small, x, y } = scales(width, height)

  context.font = `13px ${font}`
  context.strokeStyle = token('--line')
  context.fillStyle = token('--mute')
  context.textAlign = 'right'
  for (const spend of SPEND_TICKS) {
    context.beginPath()
    context.moveTo(left, y(spend))
    context.lineTo(right, y(spend))
    context.stroke()
    context.fillText(spend < 1000 ? `£${spend}` : `£${spend / 1000}K`, left - 8, y(spend) + 4)
  }
  context.textAlign = 'center'
  for (const days of small ? [0, 180, 365, 545, 730] : [0, 90, 180, 365, 545, 730]) {
    context.fillText(String(days), Math.min(x(days), right - 12), bottom + 18)
  }
  context.fillText('Days since last purchase', (left + right) / 2, bottom + 38)

  // Win back is group 0, so it is drawn last and stays on top.
  for (let group = groups.length - 1; group >= 0; group--) {
    context.fillStyle = colors[group]
    const radius = group === 0 ? 2.9 : 2
    for (const [days, spend, , index] of points) {
      if (groupOf[index] !== group) continue
      const shown = segment === null || segment === index ? strength[group] : FADED
      context.globalAlpha = shown * (group === 0 ? 0.92 : 0.55)
      context.beginPath()
      context.arc(x(days), y(spend), radius, 0, 7)
      context.fill()
    }
  }
  context.globalAlpha = 1

  const present = new Set(points.map((p) => groupOf[p[3]]))
  groups.forEach((group, i) => {
    if (!present.has(i) || strength[i] < 0.6) return
    if (segment !== null && groupOf[segment] !== i) return
    const name = segment === null ? group.name : segments[segment].name
    const size = `${count(segment === null ? group.customers : segments[segment].customers)} customers`
    context.font = `600 14px ${font}`
    const nameWidth = context.measureText(name).width
    context.font = `13px ${font}`
    const boxWidth = small
      ? nameWidth + 32
      : Math.max(nameWidth, context.measureText(size).width) + 36
    const boxLeft = Math.min(small && i === 3 ? left + 82 : x(LABELS[i][0]), right - boxWidth)
    const boxTop = y(LABELS[i][1])
    context.fillStyle = token('--card')
    context.strokeStyle = i === 0 ? colors[0] : token('--line')
    context.lineWidth = i === 0 ? 2 : 1
    context.beginPath()
    context.roundRect(boxLeft, boxTop, boxWidth, small ? 28 : 42, 6)
    context.fill()
    context.stroke()
    context.fillStyle = colors[i]
    context.beginPath()
    context.arc(boxLeft + 13, boxTop + 15, 5, 0, 7)
    context.fill()
    context.textAlign = 'left'
    context.fillStyle = token('--ink')
    context.font = `600 14px ${font}`
    context.fillText(name, boxLeft + 24, boxTop + 19)
    if (!small) {
      context.fillStyle = token('--mute')
      context.font = `13px ${font}`
      context.fillText(size, boxLeft + 24, boxTop + 35)
    }
  })
}

export function Scatter({ label, focus = null, segment = null, visible }: Props) {
  const { points, failed, retry } = useCustomers()
  const canvas = useRef<HTMLCanvasElement>(null)
  const strength = useRef(groups.map(() => 1))
  const [tip, setTip] = useState<Tip | null>(null)
  const shown = visible ?? points

  useEffect(() => {
    const element = canvas.current
    if (!element || !shown) return
    const from = [...strength.current]
    const to = groups.map((_, i) => (focus === null || focus === i ? 1 : FADED))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const same = from.every((value, i) => value === to[i])
    const started = performance.now()
    let frame = 0
    const step = (now: number) => {
      const progress = still || same ? 1 : Math.min(1, Math.max(0, now - started) / 280)
      strength.current = to.map((value, i) => from[i] + (value - from[i]) * progress)
      draw(element, shown, strength.current, segment)
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)

    const redraw = () => draw(element, shown, strength.current, segment)
    const resize = new ResizeObserver(redraw)
    resize.observe(element)
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    scheme.addEventListener('change', redraw)
    document.fonts.ready.then(redraw)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      scheme.removeEventListener('change', redraw)
    }
  }, [shown, focus, segment])

  const inspect = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!shown) return
    const box = event.currentTarget.getBoundingClientRect()
    const { x, y } = scales(box.width, box.height)
    const px = event.clientX - box.left
    const py = event.clientY - box.top
    let nearest: CustomerPoint | null = null
    let best = event.pointerType === 'touch' ? 500 : 140
    for (const point of shown) {
      const distance = (x(point[0]) - px) ** 2 + (y(point[1]) - py) ** 2
      if (distance < best) {
        best = distance
        nearest = point
      }
    }
    setTip(nearest && { x: event.clientX, y: event.clientY, point: nearest })
  }

  return (
    <div className={styles.plot}>
      <canvas
        ref={canvas}
        role="img"
        aria-label={label}
        onPointerMove={inspect}
        onPointerDown={inspect}
        onPointerLeave={() => setTip(null)}
      />
      {!points && !failed && <p className={`${styles.state} ${styles.loading}`}>Loading 5,837 customers…</p>}
      {failed && (
        <div className={styles.state} role="alert">
          <p>The customer chart did not load. The figures on this page are still correct.</p>
          <button type="button" className={styles.outline} onClick={retry}>
            Try again
          </button>
        </div>
      )}
      <p className={`${styles.state} ${styles.needsScript}`}>
        This chart needs JavaScript. The table under Evidence has the same segments.
      </p>
      {tip && (
        <div
          className={styles.tip}
          style={{
            left: Math.max(8, Math.min(tip.x + 16, window.innerWidth - 268)),
            top: Math.min(tip.y + 16, window.innerHeight - 110),
          }}
        >
          <b>{segments[tip.point[3]].name}</b>
          <br />
          {pounds(tip.point[1])} net spend
          <br />
          {tip.point[2]} {tip.point[2] === 1 ? 'order' : 'orders'}, last one {tip.point[0]}{' '}
          {tip.point[0] === 1 ? 'day' : 'days'} before the data ends
        </div>
      )}
    </div>
  )
}
