'use client'

import { useEffect, useRef } from 'react'
import { generateEvent } from './mock-data'
import { useEventStore } from './store'

export function useEventStream() {
  const { paused, addEvent } = useEventStore()
  const pausedRef = useRef(paused)
  const addEventRef = useRef(addEvent)
  pausedRef.current = paused
  addEventRef.current = addEvent

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    let mounted = true

    const schedule = () => {
      if (!mounted) return
      const delay = Math.random() * 3000 + 1000
      timeout = setTimeout(() => {
        if (!mounted) return
        if (!pausedRef.current) {
          addEventRef.current(generateEvent())
        }
        schedule()
      }, delay)
    }

    schedule()

    return () => {
      mounted = false
      clearTimeout(timeout)
    }
  }, [])
}
