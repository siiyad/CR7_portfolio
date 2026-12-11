import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getNextChapter, getPreviousChapter, type ChapterId } from '../../data/chapters'

export function ChapterNav({ current }: { current: ChapterId }) {
  const previous = getPreviousChapter(current)
  const next = getNextChapter(current)

  return (
    <nav className="chapter-nav" aria-label="Chapter navigation">
      <Link to={previous.route} className="chapter-nav__link">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>
          <small>Previous chapter</small>
          {previous.fullName}
        </span>
      </Link>
      <span className="chapter-nav__rule" aria-hidden="true" />
      <Link to={next.route} className="chapter-nav__link chapter-nav__link--next">
        <span>
          <small>Next chapter</small>
          {next.fullName}
        </span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </nav>
  )
}
