import { Link } from 'react-router-dom'
import { PenLine } from 'lucide-react'
import { careerRoutes } from '../../data/chapters'
import { DATA_SNAPSHOT_DATE } from '../../data/stats'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand">
            <span className="brand__mark">CR7</span>
            <span className="brand__label">
              The<br />
              Legacy
            </span>
          </Link>
          <p className="lede" style={{ marginTop: '1.2rem', maxWidth: '430px' }}>
            A cinematic record of Cristiano Ronaldo’s complete football journey — Sporting, Manchester
            United, Real Madrid, Juventus, Al Nassr and Portugal.
          </p>
        </div>

        <div>
          <h2 className="footer-title">Career chapters</h2>
          <nav className="footer-links" aria-label="Career chapters">
            {careerRoutes.map((chapter) => (
              <Link key={chapter.route} to={chapter.route}>
                {chapter.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="footer-title">The archive</h2>
          <nav className="footer-links" aria-label="Archive links">
            <Link to="/trophy-room">Trophy room</Link>
            <Link to="/statistics">Career numbers</Link>
            <Link to="/timeline">Career timeline</Link>
            <Link to="/social">Official channels</Link>
            <Link to="/sources">Sources & credits</Link>
          </nav>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Football statistics verified {DATA_SNAPSHOT_DATE}. Photography belongs to its named creators
          and licenses.
        </p>
        <a
          className="signature"
          href="https://siiyad.vercel.app/"
          target="_blank"
          rel="noreferrer noopener external"
        >
          <PenLine size={14} aria-hidden="true" />
          Created by Siyad
        </a>
      </div>
    </footer>
  )
}
