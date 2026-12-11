import { Link } from 'react-router-dom'
import { PenLine } from 'lucide-react'
import { chapters } from '../../data/chapters'
import { DATA_SNAPSHOT_DATE } from '../../data/stats'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-mark">
        <span className="footer-mark__word">CR7</span>
        <span className="footer-mark__rule" aria-hidden="true" />
        <span className="footer-mark__line">
          The Standard<span>Madeira to the world.</span>
        </span>
      </div>

      <div className="container footer-grid">
        <div className="footer-intro">
          <p className="footer-lede">
            A cinematic football biography in six chapters — built on licensed photography and a
            documented statistical record.
          </p>
          <span className="footer-stamp">Data snapshot · {DATA_SNAPSHOT_DATE}</span>
        </div>

        <div>
          <h2 className="footer-title">Career</h2>
          <nav className="footer-links" aria-label="Career chapters">
            {chapters.map((chapter) => (
              <Link key={chapter.route} to={chapter.route}>
                {chapter.fullName}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="footer-title">Archive</h2>
          <nav className="footer-links" aria-label="Archive links">
            <Link to="/trophy-room">Trophy Room</Link>
            <Link to="/statistics">Statistics</Link>
            <Link to="/timeline">Timeline</Link>
            <Link to="/social">Official Channels</Link>
            <Link to="/sources">Sources & Credits</Link>
          </nav>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Independent editorial project. Not affiliated with Cristiano Ronaldo, any club, FIFA, UEFA
          or Al Nassr. Photography remains the property of its named creators.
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
