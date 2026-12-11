import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { ChapterNav } from '../components/career/ChapterNav'
import { EditorialImage } from '../components/media/EditorialImage'
import { ArchiveLinkCard } from '../components/media/ArchiveVideo'
import { Reveal } from '../components/ui/Reveal'
import { chapterMap } from '../data/chapters'
import { getArchiveLinksForChapter } from '../data/videos'
import { useSeo } from '../hooks/useSeo'

type Act = 'first' | 'second'

const acts = {
  first: {
    tab: 'First era',
    years: '2003 — 2009',
    title: 'The Rise',
    statement: 'A teenager becomes the standard.',
    image: 'united-first' as const,
    alt: 'Cristiano Ronaldo playing for Manchester United in November 2008.',
    caption: 'Old Trafford, November 2008 — the Ballon d’Or season.',
    appearances: '292',
    goals: '118',
    trophies: '9',
    narrative: [
      'He arrived in 2003 as a wiry winger with a step-over and no certainty about the end product. Six years later he left as the Ballon d’Or winner, a Champions League winner and the most complete attacking force in English football.',
      'The transformation was technical and physical, but also structural: from touchline winger to a forward who attacked the box, scored from everywhere and made the team’s biggest nights revolve around him.',
    ],
    milestones: [
      ['16 Aug 2003', 'Debut against Bolton Wanderers at Old Trafford'],
      ['2004', 'First senior trophy — FA Cup'],
      ['2006 — 2009', 'Three consecutive Premier League titles'],
      ['2008', 'UEFA Champions League winner in Moscow'],
      ['2008', 'Ballon d’Or and FIFA World Player of the Year'],
      ['2009', 'Departs for Real Madrid'],
    ],
    trophiesList: [
      'Premier League ×3',
      'UEFA Champions League ×1',
      'FA Cup ×1',
      'EFL Cup ×2',
      'FA Community Shield ×1',
      'FIFA Club World Cup ×1',
    ],
  },
  second: {
    tab: 'Second era',
    years: '2021 — 2022',
    title: 'The Return',
    statement: 'The homecoming, and the closing page.',
    image: 'united-second' as const,
    alt: 'Old Trafford before a Manchester United match in September 2021.',
    caption: 'Old Trafford, September 2021 — the return.',
    appearances: '54',
    goals: '27',
    trophies: '0',
    narrative: [
      'The return was announced in August 2021 and completed a circuit that had begun eighteen years earlier. His second debut, against Newcastle United in September 2021, produced two goals and a stadium operating on memory and hope.',
      'The spell did not deliver team trophies. It did deliver Champions League goals, a 2021—22 season of 24 goals across all competitions, and a final, short 2022—23 segment before the contract ended in November 2022.',
    ],
    milestones: [
      ['27 Aug 2021', 'Return to Manchester United confirmed'],
      ['11 Sep 2021', 'Two goals on the second debut against Newcastle'],
      ['2021 — 22', '24 goals in all competitions'],
      ['2021 — 22', 'Six Champions League group-stage goals'],
      ['Nov 2022', 'Contract ended; departure from Old Trafford'],
    ],
    trophiesList: [
      'No team trophies in the second spell',
      '27 goals in 54 appearances',
      'A 2021—22 season of 24 goals',
    ],
  },
} as const

export default function UnitedPage() {
  const chapter = chapterMap['manchester-united']
  const [act, setAct] = useState<Act>('first')
  const content = acts[act]

  useSeo({
    title: 'Manchester United · CR7 — The Standard',
    description:
      'Two distinct Manchester United eras: the rise from 2003 to 2009 and the return from 2021 to 2022. 346 appearances, 145 goals, nine team trophies.',
    canonicalPath: '/manchester-united',
  })

  return (
    <main id="main-content" className="page page--united">
      <ChapterHero chapter={chapter} />

      <section className="section united-acts">
        <div className="container">
          <div className="united-acts__intro">
            <span className="eyebrow">Two spells · one club</span>
            <h2 className="display-lg">
              Old Trafford,
              <br />
              <span className="text-serif">in two movements.</span>
            </h2>
            <p>
              These are not one era. The first spell built a superstar; the second brought him home.
              They are separated here in structure, colour and record — never merged into a single
              undifferentiated block.
            </p>
          </div>

          <div className="act-tabs" role="tablist" aria-label="Manchester United eras">
            {(Object.keys(acts) as Act[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`act-tab-${key}`}
                aria-selected={act === key}
                aria-controls={`act-panel-${key}`}
                tabIndex={act === key ? 0 : -1}
                className={`act-tabs__tab act-tabs__tab--${key} ${act === key ? 'is-active' : ''}`}
                onClick={() => setAct(key)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                    event.preventDefault()
                    setAct(key === 'first' ? 'second' : 'first')
                  }
                }}
              >
                <span className="act-tabs__label">
                  {acts[key].tab} <span>{acts[key].years}</span>
                </span>
                <span className="act-tabs__title">{acts[key].title}</span>
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`act-panel-${act}`}
            aria-labelledby={`act-tab-${act}`}
            className={`act-panel act-panel--${act}`}
            tabIndex={0}
          >
            <Reveal key={act}>
              <div className="act-panel__head">
                <span className="eyebrow">
                  {content.tab} · {content.years}
                </span>
                <h3 className="display-md">{content.statement}</h3>
              </div>

              <div className="act-panel__grid">
                <div className="act-panel__media">
                  <EditorialImage
                    assetId={content.image}
                    alt={content.alt}
                    caption={content.caption}
                    ratio="4 / 3"
                    sizes="(max-width: 980px) 100vw, 52vw"
                  />
                </div>

                <div className="act-panel__copy">
                  {content.narrative.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  <dl className="act-panel__figures">
                    <div>
                      <dd>{content.appearances}</dd>
                      <dt>Appearances</dt>
                    </div>
                    <div>
                      <dd>{content.goals}</dd>
                      <dt>Goals</dt>
                    </div>
                    <div>
                      <dd>{content.trophies}</dd>
                      <dt>Team trophies</dt>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="act-panel__lower">
                <div>
                  <h4>Milestones</h4>
                  <ol className="act-milestones">
                    {content.milestones.map(([date, label]) => (
                      <li key={`${date}-${label}`}>
                        <span>{date}</span>
                        <span>{label}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4>The record</h4>
                  <ul className="act-trophies">
                    {content.trophiesList.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section united-ledger">
        <div className="container united-ledger__grid">
          <div>
            <span className="eyebrow">The combined ledger</span>
            <h2 className="display-md">346 appearances. 145 goals. Two acts.</h2>
            <p>
              The combined totals are useful only after the spells have been separated. The first era
              produced 292 appearances and 118 goals; the second produced 54 and 27.
            </p>
          </div>
          <table className="ledger-table">
            <caption>Manchester United senior record by spell</caption>
            <thead>
              <tr>
                <th scope="col">Spell</th>
                <th scope="col">Apps</th>
                <th scope="col">Goals</th>
                <th scope="col">Trophies</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">2003—2009</th>
                <td>292</td>
                <td>118</td>
                <td>9</td>
              </tr>
              <tr>
                <th scope="row">2021—2022</th>
                <td>54</td>
                <td>27</td>
                <td>0</td>
              </tr>
              <tr>
                <th scope="row">Combined</th>
                <td>346</td>
                <td>145</td>
                <td>9</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" aria-labelledby="united-archive">
        <div className="container">
          <div className="archive-head">
            <div>
              <span className="eyebrow">Official archive</span>
              <h2 id="united-archive" className="display-md">
                The league’s own footage.
              </h2>
            </div>
            <p>
              Premier League archive searches open on the competition’s verified channel. No
              third-party re-upload is linked.
            </p>
          </div>
          <div className="archive-links">
            {getArchiveLinksForChapter('manchester-united').map((link) => (
              <ArchiveLinkCard key={link.id} link={link} />
            ))}
            <a
              className="archive-link"
              href="https://www.manutd.com/"
              target="_blank"
              rel="noreferrer noopener external"
            >
              <span className="archive-link__channel">Manchester United</span>
              <span className="archive-link__title">The club’s official record</span>
              <span className="archive-link__description">
                Club-verified history, squads and honours at manutd.com.
              </span>
              <span className="archive-link__cta">
                Official club site <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <ChapterNav current="manchester-united" />
    </main>
  )
}
