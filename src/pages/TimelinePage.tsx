import { CareerTimeline } from '../components/timeline/CareerTimeline'
import { Reveal } from '../components/ui/Reveal'
import { useSeo } from '../hooks/useSeo'

export default function TimelinePage() {
  useSeo({
    title: 'Career timeline · CR7 — The Legacy',
    description:
      'An interactive Cristiano Ronaldo timeline: Sporting, Manchester United, Real Madrid, Juventus, Al Nassr and Portugal from 2002 to 2026.',
    canonicalPath: '/timeline',
  })

  return (
    <main className="page-shell" id="main-content">
      <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)', paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">From Lisbon to Riyadh</span>
            <h1 className="page-title" style={{ marginTop: '0.8rem' }}>
              The career timeline
            </h1>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              Use the year rail or filters to move through clubs, Portugal, awards and records without an
              endless page. Every event is dated and factual.
            </p>
          </Reveal>
        </div>
      </section>

      <CareerTimeline />
    </main>
  )
}
