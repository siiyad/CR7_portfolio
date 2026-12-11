import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { chapters } from '../../data/chapters'

const archiveLinks = [
  { to: '/trophy-room', label: 'Trophy Room', meta: '36 team honours' },
  { to: '/statistics', label: 'Statistics', meta: 'The verified record' },
  { to: '/timeline', label: 'Timeline', meta: '1985 — 2026' },
  { to: '/social', label: 'Official Channels', meta: 'Verified destinations' },
  { to: '/sources', label: 'Sources & Credits', meta: 'Provenance' },
]

const careerOrder = ['sporting-cp', 'manchester-united', 'real-madrid', 'juventus', 'al-nassr', 'portugal']
const careerChapters = careerOrder.map((id) => chapters.find((chapter) => chapter.id === id)!)

type OpenPanel = 'career' | 'archive' | null

export function SiteHeader() {
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [condensed, setCondensed] = useState(false)
  const lastScroll = useRef(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const reduced = useReducedMotion()

  const closeMenus = () => {
    setOpenPanel(null)
    setDrawerOpen(false)
  }

  useEffect(() => {
    function onScroll() {
      const current = window.scrollY
      setCondensed(current > 24)
      const goingDown = current > lastScroll.current
      setHidden(goingDown && current > 460 && !drawerOpen && !openPanel)
      lastScroll.current = current
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [drawerOpen, openPanel])

  useEffect(() => {
    if (!openPanel) return
    function onPointerDown(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpenPanel(null)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpenPanel(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openPanel])

  useEffect(() => {
    if (!drawerOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const firstLink = drawerRef.current?.querySelector<HTMLElement>('a, button')
    window.setTimeout(() => firstLink?.focus(), 60)

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab' || !drawerRef.current) return
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [drawerOpen])

  const careerActive = careerChapters.some((chapter) => chapter.route === location.pathname)
  const archiveActive = archiveLinks.some((link) => link.to === location.pathname)

  return (
    <>
      <header
        className={`site-header ${condensed ? 'is-condensed' : ''} ${hidden ? 'is-hidden' : ''}`}
      >
        <div className="site-header__inner container">
          <Link to="/" className="brand" onClick={closeMenus}>
            <span className="brand__mark">CR7</span>
            <span className="brand__rule" aria-hidden="true" />
            <span className="brand__label">
              The Standard
              <small>Est. Madeira · 1985</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <div className="nav-group" ref={openPanel === 'career' ? panelRef : undefined}>
              <button
                type="button"
                className={`nav-group__trigger ${careerActive ? 'is-active' : ''}`}
                aria-expanded={openPanel === 'career'}
                aria-controls="career-panel"
                onClick={() => setOpenPanel(openPanel === 'career' ? null : 'career')}
              >
                Career <ChevronDown size={14} aria-hidden="true" />
              </button>
              <AnimatePresence>
                {openPanel === 'career' ? (
                  <motion.div
                    id="career-panel"
                    className="nav-panel nav-panel--career"
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <span className="nav-panel__label">The six chapters</span>
                    {careerChapters.map((chapter) => (
                      <NavLink key={chapter.route} to={chapter.route} className="nav-panel__link" onClick={closeMenus}>
                        <span className="nav-panel__number">{chapter.chapterNumber}</span>
                        <span className="nav-panel__name">{chapter.fullName}</span>
                        <span className="nav-panel__meta">{chapter.years}</span>
                      </NavLink>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="nav-group" ref={openPanel === 'archive' ? panelRef : undefined}>
              <button
                type="button"
                className={`nav-group__trigger ${archiveActive ? 'is-active' : ''}`}
                aria-expanded={openPanel === 'archive'}
                aria-controls="archive-panel"
                onClick={() => setOpenPanel(openPanel === 'archive' ? null : 'archive')}
              >
                Archive <ChevronDown size={14} aria-hidden="true" />
              </button>
              <AnimatePresence>
                {openPanel === 'archive' ? (
                  <motion.div
                    id="archive-panel"
                    className="nav-panel nav-panel--archive"
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {archiveLinks.map((link) => (
                      <NavLink key={link.to} to={link.to} className="nav-panel__link" onClick={closeMenus}>
                        <span className="nav-panel__name">{link.label}</span>
                        <span className="nav-panel__meta">{link.meta}</span>
                      </NavLink>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </nav>

          <div className="site-header__status" aria-hidden="true">
            <span className="status-dot" />
            2026 archive
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label="Open navigation — Index"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
            <span>Index</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            className="mobile-nav"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div
              ref={drawerRef}
              className="mobile-nav__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="mobile-nav__head">
                <span className="brand__mark">CR7</span>
                <button
                  type="button"
                  className="mobile-nav__close"
                  aria-label="Close navigation"
                  onClick={() => setDrawerOpen(false)}
                >
                  <X size={24} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Career chapters">
                <span className="mobile-nav__label">Career</span>
                {careerChapters.map((chapter) => (
                  <NavLink key={chapter.route} to={chapter.route} className="mobile-nav__link" onClick={closeMenus}>
                    <span className="mobile-nav__number">{chapter.chapterNumber}</span>
                    <span>
                      {chapter.fullName}
                      <small>{chapter.years}</small>
                    </span>
                  </NavLink>
                ))}
              </nav>

              <nav aria-label="The archive">
                <span className="mobile-nav__label">Archive</span>
                {archiveLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} className="mobile-nav__link mobile-nav__link--plain" onClick={closeMenus}>
                    <span>{link.label}</span>
                    <small>{link.meta}</small>
                  </NavLink>
                ))}
              </nav>

              <p className="mobile-nav__foot">
                Career statistics verified 10 December 2026. Photographs licensed individually.
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
