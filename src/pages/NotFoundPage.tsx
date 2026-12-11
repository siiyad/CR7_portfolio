import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'

export default function NotFoundPage() {
  useSeo({
    title: 'Not found · CR7 — The Standard',
    description: 'This page is not part of the CR7 archive.',
    canonicalPath: '/404',
  })

  return (
    <main id="main-content" className="page not-found">
      <div className="container not-found__inner">
        <span className="eyebrow">404 · Outside the archive</span>
        <h1 className="display-xl">
          This page
          <br />
          <span className="text-serif">left the record.</span>
        </h1>
        <p>
          The address does not match a chapter or an archive page. The documentary itself is still
          intact.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="button button--solid">
            Return to the opening <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/timeline" className="button button--ghost">
            Open the timeline
          </Link>
        </div>
      </div>
    </main>
  )
}
