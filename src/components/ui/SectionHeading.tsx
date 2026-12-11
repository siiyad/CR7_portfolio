import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  body?: ReactNode
  align?: 'start' | 'center'
  index?: string
  action?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'start',
  index,
  action,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      <div className="section-heading__meta">
        {index ? <span className="section-heading__index">{index}</span> : null}
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__main">
        <h2>{title}</h2>
        {body ? <p className="section-heading__body">{body}</p> : null}
      </div>
      {action ? <div className="section-heading__action">{action}</div> : null}
    </header>
  )
}
