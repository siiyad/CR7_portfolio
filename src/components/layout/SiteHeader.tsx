import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { careerRoutes } from '../../data/chapters'

const primaryRoutes = [
  { route: '/trophy-room', label: 'Trophies' },
  { route: '/statistics', label: 'Numbers' },
  { route: '/timeline', label: 'Timeline' },
]

const secondaryRoutes = [
  { route: '/social', label: 'Social' },
  { route: '/sources', label: 'Sources' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand__mark">CR7</span>
          <span className="brand__label">
            The<br />
            Legacy
          </span>
        </Link>

        <nav className="header-actions" aria-label="Primary">
          {primaryRoutes.map((item) => (
            <NavLink key={item.route} to={item.route} className="nav-link desktop-only">
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            className="icon-button"
            aria-expanded={open}
            aria-controls="cr7-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            <span className="sr-only">{open ? 'Close navigation' : 'Open navigation'}</span>
          </button>
        </nav>
      </div>

      {open ? (
        <div className="mobile-panel" id="cr7-navigation" role="dialog" aria-label="Site navigation">
          <div className="container">
            <span className="eyebrow">Career chapters</span>
            <nav className="mobile-nav" aria-label="Career chapters">
              {careerRoutes.map((item, index) => (
                <NavLink
                  key={item.route}
                  to={item.route}
                  ref={index === 0 ? firstLinkRef : undefined}
                  onClick={() => setOpen(false)}
                >
                  <small>0{index}</small>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <span className="eyebrow" style={{ marginTop: '2rem' }}>
              Data & story
            </span>
            <nav className="mobile-nav" aria-label="Data sections">
              {[...primaryRoutes, ...secondaryRoutes].map((item) => (
                <NavLink key={item.route} to={item.route} onClick={() => setOpen(false)}>
                  <span />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  )
}
