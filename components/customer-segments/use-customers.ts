'use client'

import { useEffect, useSyncExternalStore } from 'react'
import type { CustomerPoint } from '@/lib/customer-segments'

type State = { points: CustomerPoint[] | null; failed: boolean }

// One download shared by every chart on the page, so one retry fixes them all.
const empty: State = { points: null, failed: false }
let state = empty
let loading = false
const listeners = new Set<() => void>()

function update(next: State) {
  state = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

async function load() {
  if (loading || state.points) return
  loading = true
  update(empty)
  try {
    const response = await fetch('/projects/customer-segments/customers.json')
    if (!response.ok) throw new Error(`Customer data returned ${response.status}`)
    update({ points: await response.json(), failed: false })
  } catch (error) {
    console.error(error)
    update({ points: null, failed: true })
  } finally {
    loading = false
  }
}

export function useCustomers() {
  const current = useSyncExternalStore(subscribe, () => state, () => empty)
  useEffect(() => {
    load()
  }, [])
  return { ...current, retry: load }
}
