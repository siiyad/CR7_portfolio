import type { ReactNode } from 'react'
import { Reveal } from '../ui/Reveal'

interface PageMastheadProps {
  eyebrow: string
  title: ReactNode
  lede: string
  index?: string
  meta?: ReactNode
  children?: ReactNode
}

export function PageMasthead({ eyebrow, title, lede, index, meta, children }: PageMastheadProps) {
  return (
    <header className="page-masthead">
      <div className="container page-masthead__inner">
        <div className="page-masthead__top">
          <span className="eyebrow">{eyebrow}</span>
          {index ? <span className="page-masthead__index">{index}</span> : null}
        </div>
        <Reveal>
          <h1 className="page-masthead__title">{title}</h1>
        </Reveal>
        <div className="page-masthead__foot">
          <p className="page-masthead__lede">{lede}</p>
          {meta ? <div className="page-masthead__meta">{meta}</div> : null}
        </div>
        {children}
      </div>
    </header>
  )
}
