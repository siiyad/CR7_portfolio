import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { LightboxProvider } from './components/media/Lightbox'

const HomePage = lazy(() => import('./pages/HomePage'))
const PortugalPage = lazy(() => import('./pages/PortugalPage'))
const SportingPage = lazy(() => import('./pages/SportingPage'))
const UnitedPage = lazy(() => import('./pages/UnitedPage'))
const MadridPage = lazy(() => import('./pages/MadridPage'))
const JuventusPage = lazy(() => import('./pages/JuventusPage'))
const AlNassrPage = lazy(() => import('./pages/AlNassrPage'))
const TrophiesPage = lazy(() => import('./pages/TrophiesPage'))
const StatsPage = lazy(() => import('./pages/StatsPage'))
const TimelinePage = lazy(() => import('./pages/TimelinePage'))
const SocialPage = lazy(() => import('./pages/SocialPage'))
const SourcesPage = lazy(() => import('./pages/SourcesPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function RouteFallback() {
  return (
    <main className="page-shell" aria-busy="true">
      <div className="container" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <span className="eyebrow">CR7</span>
        <h1 className="display-lg text-outline">Loading</h1>
      </div>
    </main>
  )
}

export default function App() {
  const location = useLocation()
  const reduced = useReducedMotion()

  return (
    <LightboxProvider>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/portugal" element={<PortugalPage />} />
              <Route path="/sporting-cp" element={<SportingPage />} />
              <Route path="/manchester-united" element={<UnitedPage />} />
              <Route path="/real-madrid" element={<MadridPage />} />
              <Route path="/juventus" element={<JuventusPage />} />
              <Route path="/al-nassr" element={<AlNassrPage />} />
              <Route path="/trophy-room" element={<TrophiesPage />} />
              <Route path="/statistics" element={<StatsPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/social" element={<SocialPage />} />
              <Route path="/sources" element={<SourcesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
      <SiteFooter />
    </LightboxProvider>
  )
}
