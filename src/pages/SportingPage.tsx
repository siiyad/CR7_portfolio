import { ArrowUpRight } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { ChapterNav } from '../components/career/ChapterNav'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { chapterMap } from '../data/chapters'
import { timelineEvents } from '../data/timeline'
import { useSeo } from '../hooks/useSeo'

const season = [
  {
    date: '14 August 2002',
    title: 'Senior debut',
    body: 'Aged 17, he comes off the bench against Inter Milan in a UEFA Champions League qualifying tie. The first senior appearance arrives before the first senior contract story.',
  },
  {
    date: '7 October 2002',
    title: 'Two goals on the home league debut',
    body: 'A brace against Moreirense turns a home league debut into an announcement. The five senior goals of the season begin here.',
  },
  {
    date: '2002',
    title: 'The Supertaça',
    body: 'Sporting win the Supertaça Cândido de Oliveira. It is the only senior team trophy of his Sporting season — and the first of his career.',
  },
  {
    date: '6 August 2003',
    title: 'The friendly that changed the direction',
    body: 'Manchester United open Lisbon’s new Estádio José Alvalade against Sporting. The teenager’s performance accelerates a transfer that was already being discussed.',
  },
  {
    date: '12 August 2003',
    title: 'Sporting to Manchester United',
    body: 'Six days after the friendly, United complete the signing. Sporting’s academy graduate leaves after one senior season, 31 appearances and five goals.',
  },
]

export default function SportingPage() {
  const chapter = chapterMap['sporting-cp']
  const events = timelineEvents.filter((event) => event.chapter === 'sporting-cp')

  useSeo({
    title: 'Sporting CP · CR7 — The Standard',
    description:
      'The origin chapter: Cristiano Ronaldo’s Sporting CP season, the 2002 Supertaça, the 2003 friendly against Manchester United and the transfer to Old Trafford.',
    canonicalPath: '/sporting-cp',
  })

  return (
    <main id="main-content" className="page page--sporting">
      <ChapterHero chapter={chapter} />

      <section className="section sporting-monograph">
        <div className="container sporting-monograph__grid">
          <div className="sporting-monograph__rail" aria-hidden="true">
            <span>Lisbon</span>
            <span>2002 — 2003</span>
            <span>Academy to first team</span>
          </div>

          <div className="sporting-monograph__copy">
            <span className="eyebrow">The first senior season</span>
            <h2 className="display-lg">
              One season.
              <br />
              <span className="text-serif">A door left open.</span>
            </h2>
            <p className="drop-cap">
              He arrived in Lisbon at twelve, a boy from Madeira in a mainland academy. By 2002 he
              was in the first-team orbit. By 2003 he was gone — but not before a single season had
              made the case.
            </p>
            <p>
              The numbers are modest beside what followed: 31 senior appearances, five goals, one
              Supertaça. The significance is not the size of the season. It is the speed of the
              transition from academy prospect to a player Manchester United moved quickly to sign.
            </p>
            <p>
              This chapter is deliberately intimate. There is no Madrid-scale mythology here, and no
              attempt to invent it. Sporting is the room before the stage: the academy, the debut,
              the brace, the friendly, the exit.
            </p>

            <dl className="sporting-monograph__facts">
              <div>
                <dt>Senior appearances</dt>
                <dd>31</dd>
              </div>
              <div>
                <dt>Senior goals</dt>
                <dd>5</dd>
              </div>
              <div>
                <dt>Team trophy</dt>
                <dd>1</dd>
              </div>
              <div>
                <dt>Age at debut</dt>
                <dd>17</dd>
              </div>
            </dl>
          </div>

          <div className="sporting-monograph__media">
            <EditorialImage
              assetId="sporting-museum"
              alt="Cristiano Ronaldo’s Sporting heritage display in the club museum in Lisbon."
              caption="The Sporting museum, Lisbon: the origin chapter preserved in glass."
              ratio="3 / 4"
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
            <div className="sporting-monograph__stamp">
              <span>Estádio José Alvalade</span>
              <span>38° 45′ N · 9° 11′ W</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section sporting-season">
        <div className="container">
          <header className="sporting-season__head">
            <span className="eyebrow">The season, in five moments</span>
            <h2 className="display-md">
              Small club chapter.
              <br />
              <span className="text-serif">Large consequence.</span>
            </h2>
          </header>

          <ol className="sporting-season__list">
            {season.map((moment, index) => (
              <li key={moment.title}>
                <Reveal delay={index * 0.04}>
                  <span className="sporting-season__date">{moment.date}</span>
                  <div>
                    <h3>{moment.title}</h3>
                    <p>{moment.body}</p>
                  </div>
                  <span className="sporting-season__index">{String(index + 1).padStart(2, '0')}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sporting-quote">
        <div className="container sporting-quote__inner">
          <p className="sporting-quote__line">
            The friendly against Manchester United was the hinge. Everything after it belongs to a
            different career.
          </p>
          <div className="sporting-quote__meta">
            <span>Editorial note</span>
            <span>6 August 2003 · Lisbon</span>
          </div>
        </div>
      </section>

      <section className="section sporting-transfer">
        <div className="container sporting-transfer__grid">
          <div>
            <span className="eyebrow">The departure</span>
            <h2 className="display-md">Sold before the season could become a career.</h2>
            <p>
              Manchester United’s move was completed on 12 August 2003. Sporting lost a first-team
              winger after one senior season; English football gained the player who would define its
              next decade.
            </p>
            <a
              className="button button--ghost"
              href="https://www.sporting.pt/"
              target="_blank"
              rel="noreferrer noopener external"
            >
              Sporting CP official site <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <dl className="sporting-transfer__numbers">
            <div>
              <dd>2002</dd>
              <dt>Senior debut year</dt>
            </div>
            <div>
              <dd>2003</dd>
              <dt>Transfer to Manchester United</dt>
            </div>
            <div>
              <dd>{events.length}</dd>
              <dt>Timeline entries in this chapter</dt>
            </div>
          </dl>
        </div>
      </section>

      <ChapterNav current="sporting-cp" />
    </main>
  )
}
