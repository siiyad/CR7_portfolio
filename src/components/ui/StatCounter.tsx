import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

interface StatCounterProps {
  value: number
  label: string
  detail?: string
  accent?: boolean
}

export function StatCounter({ value, label, detail, accent = false }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? value : 0)

  useEffect(() => {
    if (!inView || reduced) return
    let frame = 0
    let startTime: number | null = null
    const duration = 1350

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value])

  return (
    <div ref={ref} className="stat-card" data-accent={accent}>
      <strong aria-label={`${value} ${label}`}>{display.toLocaleString()}</strong>
      <span>{label}</span>
      {detail ? <p>{detail}</p> : null}
    </div>
  )
}
