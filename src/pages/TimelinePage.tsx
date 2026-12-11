import { PageMasthead } from '../components/layout/PageMasthead'
import { CareerTimeline } from '../components/timeline/CareerTimeline'
import { EditorialImage } from '../components/media/EditorialImage'
import { FreshnessStamp } from '../components/ui/FreshnessStamp'
import { timelineEvents } from '../data/timeline'
import { useSeo } from '../hooks/useSeo'

export default function TimelinePage() {
  useSeo({
    title: 'Career timeline · CR7 — The Standard',
    description:
      'The complete Cristiano Ronaldo chronology, from Funchal in 1985 to the Portugal farewell in November 2026, with filters for clubs, Portugal, awards and records.',
    canonicalPath: '/timeline',
  })

  return (
    <main id="main-content" className="page page--archive">
      <PageMasthead
        eyebrow="The archive"
        index="Chronology"
        title={
          <>
            The career
            <br />
            <span className="text-serif">timeline.</span>
          </>
        }
        lede={`${timelineEvents.length} documented moments from 1985 to December 2026. The chronology keeps the completed international era and the active Al Nassr era visibly distinct.`}
        meta={
          <>
            <div>
              <strong>{timelineEvents.length}</strong>
              <span>Timeline entries</span>
            </div>
            <div>
              <strong>1985</strong>
              <span>Funchal</span>
            </div>
            <div>
              <strong>2026</strong>
              <span>Farewell &amp; present</span>
            </div>
          </>
        }
      />

      <section className="timeline-era-band">
        <div className="container timeline-era-band__grid">
          <div className="timeline-era-band__card">
            <EditorialImage
              assetId="portugal-hero"
              alt="Cristiano Ronaldo in Portugal colours."
              caption="Completed international era · 2003 — 5 November 2026."
              ratio="16 / 10"
              sizes="(max-width: 900px) 100vw, 46vw"
            />
            <span className="timeline-era-band__label">International era · closed</span>
          </div>
          <div className="timeline-era-band__card">
            <EditorialImage
              assetId="al-nassr"
              alt="Cristiano Ronaldo in Al Nassr colours."
              caption="Active club era · 2023 — present. Under contract to June 2027."
              ratio="16 / 10"
              sizes="(max-width: 900px) 100vw, 46vw"
            />
            <span className="timeline-era-band__label timeline-era-band__label--active">
              Club era · active
            </span>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="sr-only">Career chronology</h2>
          <CareerTimeline />
          <FreshnessStamp className="timeline__stamp" context="Timeline entries" />
        </div>
      </section>
    </main>
  )
}
