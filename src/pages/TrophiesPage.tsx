import { TrophyRoom } from '../components/trophies/TrophyRoom'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { useSeo } from '../hooks/useSeo'

export default function TrophiesPage() {
  useSeo({
    title: 'Trophy room · CR7 — The Legacy',
    description:
      'Filter Cristiano Ronaldo’s 36 official team trophies and grouped individual awards by club, Portugal, year and competition.',
    canonicalPath: '/trophy-room',
  })

  return (
    <main className="page-shell" id="main-content">
      <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <div className="container split split--image-right">
          <Reveal>
            <span className="eyebrow">Digital museum</span>
            <h1 className="page-title" style={{ marginTop: '0.8rem' }}>
              The trophy room
            </h1>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              Thirty-six official team honours, five Ballons d’Or, seven Champions League scoring titles and
              four European Golden Shoes — all organized, filterable and separated by category.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="ballon-dor"
              alt="Cristiano Ronaldo’s 2008 Ballon d’Or trophy displayed in the Real Madrid museum."
              ratio="4 / 3"
              objectPosition="50% 35%"
            />
          </Reveal>
        </div>
      </section>

      <TrophyRoom />
    </main>
  )
}
