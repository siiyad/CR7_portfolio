import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

/**
 * Fail-safe reveal: if the user prefers reduced motion we render the content
 * immediately. Otherwise the element animates in but is never dependent on a
 * separate observer library, so content cannot be stranded at opacity 0.
 */
export function Reveal({ children, className, delay = 0, y = 22, once = true }: RevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

interface MaskedLineProps {
  children: ReactNode
  delay?: number
  className?: string
}

/** A clipped line reveal for editorial headlines. */
export function MaskedLine({ children, delay = 0, className }: MaskedLineProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <span className={className}>{children}</span>
  }

  return (
    <span className="mask-line">
      <motion.span
        className={className}
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: 'block' }}
      >
        {children}
      </motion.span>
    </span>
  )
}
