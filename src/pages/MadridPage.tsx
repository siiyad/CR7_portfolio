import { ArrowUpRight } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { ChapterNav } from '../components/career/ChapterNav'
import { EditorialImage } from '../components/media/EditorialImage'
import { ArchiveLinkCard } from '../components/media/ArchiveVideo'
import { Reveal } from '../components/ui/Reveal'
import { chapterMap } from '../data/chapters'
import { teamAchievements } from '../data/achievements'
import { getArchiveLinksForChapter } from '../data/videos'
import { useSeo } from '../hooks/useSeo'

const seasons = [
  { season: '2009—10', goals: 33, note: 'The first season: 33 goals in all competitions.' },
  { season: '2010—11', goals: 53, note: 'A first Pichichi and a Copa del Rey.' },
  { season: '2011—12', goals: 60, note: 'La Liga won with a record 100 points.' },
  { season: '2012—13', goals: 55, note: 'A third straight season above 50 goals.' },
  { season: '2013—14', goals: 51, note: 'La Décima; 17 goals in one Champions League campaign.' },
  { season: '2014—15', goals: 61, note: 'A personal season high in Madrid.' },
  { season: '2015—16', goals: 51, note: 'Undécima — the second Champions League in three years.' },
  { season: '2016—17', goals: 42, note: 'La Liga and a second consecutive European crown.' },
  { season: '2017—18', goals: 44, note: 'The three-peat, completed in Kyiv.' },
]

const europeanNights = [
  { year: '2014', city: 'Lisbon', title: 'La Décima', body: 'Real Madrid win the tenth European Cup. Ronaldo scores in the final against Atlético Madrid.' },
  { year: '2016', city: 'Milan', title: 'Undécima', body: 'A second Champions League in three seasons, won on penalties against Atlético Madrid.' },
  { year: '2017', city: 'Cardiff', title: 'Duodécima', body: 'A first successful defence in the modern era; Ronaldo scores twice in the final against Juventus.' },
  { year: '2018', city: 'Kyiv', title: 'The three-peat', body: 'A third consecutive Champions League title, the fourth of his Madrid career.' },
]

export default function MadridPage() {
  const chapter = chapterMap['real-madrid']
  const madridTrophies = teamAchievements.filter((item) => item.chapter === 'real-madrid')

  useSeo({
    title: 'Real Madrid · CR7 — The Standard',
    description:
      'Nine seasons, 450 goals and four Champions League titles: Cristiano Ronaldo’s Real Madrid career, season by season, with the full honours record.',
    canonicalPath: '/real-madrid',
  })

  return (
    <main id="main-content" className="page page--madrid">
      <ChapterHero chapter={chapter} />

      <section className="madrid-cinema">
        <div className="madrid-cinema__media">
          <img
            src="/media/real-madrid-1280.webp"
            alt="Cristiano Ronaldo in Real Madrid colours."
            width={1280}
            height={853}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="madrid-cinema__scrim" aria-hidden="true" />
        <div className="container madrid-cinema__copy">
          <span className="eyebrow">Santiago Bernabéu · 2009 — 2018</span>
          <p className="madrid-cinema__figure">450</p>
          <p className="madrid-cinema__line">
            goals in 438 official appearances.
            <br />
            A club record at the moment of departure.
          </p>
          <p className="madrid-cinema__note">
            Nine seasons. Sixteen major team trophies. Four Ballons d’Or won as a Real Madrid player.
          </p>
        </div>
      </section>

      <section className="section madrid-seasons">
        <div className="container">
          <header className="madrid-seasons__head">
            <div>
              <span className="eyebrow">The nine seasons</span>
              <h2 className="display-lg">
                Consistency
                <br />
                <span className="text-serif">as a form of drama.</span>
              </h2>
            </div>
            <p>
              Every season above 30 goals. Four above 50. The Madrid chapter is not built on one
              explosion but on the refusal to return to normal.
            </p>
          </header>
        </div>

        <div className="madrid-seasons__strip" role="list" aria-label="Real Madrid season by season">
          {seasons.map((season) => (
            <article className="season-card" role="listitem" key={season.season}>
              <span className="season-card__season">{season.season}</span>
              <span className="season-card__goals">{season.goals}</span>
              <span className="season-card__label">goals, all competitions</span>
              <p>{season.note}</p>
            </article>
          ))}
        </div>
        <div className="container">
          <p className="madrid-seasons__method">
            Season totals are all-competition club figures. They sum to 450 and are presented as a
            verified snapshot rather than live data.
          </p>
        </div>
      </section>

      <section className="section madrid-europe">
        <div className="container madrid-europe__grid">
          <div className="madrid-europe__copy">
            <span className="eyebrow">European nights</span>
            <h2 className="display-md">
              Four finals.
              <br />
              <span className="text-serif">Four titles.</span>
            </h2>
            <p>
              The Champions League becomes the spine of the Madrid era: La Décima in 2014, then the
              first three-peat of the modern competition between 2016 and 2018.
            </p>
            <a
              className="button button--ghost"
              href="https://www.realmadrid.com/"
              target="_blank"
              rel="noreferrer noopener external"
            >
              Real Madrid official site <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="madrid-europe__media">
            <EditorialImage
              assetId="real-madrid-action"
              alt="Cristiano Ronaldo in action for Real Madrid in 2017."
              caption="The European era: four Champions League titles in five seasons."
              ratio="4 / 3"
              sizes="(max-width: 980px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="container">
          <ol className="europe-list">
            {europeanNights.map((night) => (
              <li key={night.year}>
                <span className="europe-list__year">{night.year}</span>
                <div>
                  <h3>
                    {night.title} <span>· {night.city}</span>
                  </h3>
                  <p>{night.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section madrid-honours">
        <div className="container">
          <header className="madrid-honours__head">
            <span className="eyebrow">The honours</span>
            <h2 className="display-md">Sixteen team trophies. No runner-up counted.</h2>
          </header>
          <div className="honours-grid">
            {madridTrophies.map((trophy, index) => (
              <Reveal key={trophy.id} delay={index * 0.03}>
                <article className="honour-card">
                  <span className="honour-card__count">×{trophy.count}</span>
                  <h3>{trophy.name}</h3>
                  <p>{trophy.years.join(' · ')}</p>
                  <span className="honour-card__desc">{trophy.description}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="madrid-archive">
        <div className="container">
          <div className="archive-head">
            <div>
              <span className="eyebrow">Official archive</span>
              <h2 id="madrid-archive" className="display-md">
                Madrid, at the source.
              </h2>
            </div>
            <p>
              Club and league channels carry the footage. These open their official archives in a new
              tab.
            </p>
          </div>
          <div className="archive-links">
            {getArchiveLinksForChapter('real-madrid').map((link) => (
              <ArchiveLinkCard key={link.id} link={link} />
            ))}
          </div>
        </div>
      </section>

      <ChapterNav current="real-madrid" />
    </main>
  )
}
