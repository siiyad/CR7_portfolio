import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'

export default function NotFoundPage() {
  useSeo({
    title: 'Page not found · CR7 — The Legacy',
    description: 'The requested CR7 — The Legacy route does not exist.',
    canonicalPath: '/404',
  })

  return (
    <main className="page-shell" id="main-content">
      <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 6rem)' }}>
        <div className="container">
          <span className="eyebrow">404</span>
          <h1 className="display-title">Out of play</h1>
          <p className="lede" style={{ marginTop: '1.4rem' }}>
            This route is not part of the CR7 legacy. Return to the Portugal-first experience and continue
            from there.
          </p>
          <div className="hero-actions">
            <Link to="/" className="btn btn--gold">
              Back to the beginning
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/timeline" className="btn btn--ghost">
              Career timeline
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
