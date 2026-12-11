import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { ArrowRight, GraduationCap, Landmark, Route } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { chapterMap } from '../data/chapters'
import { useSeo } from '../hooks/useSeo'

const milestones = [
  {
    date: '2002',
    title: 'First senior trophy',
    detail: 'Sporting win the Supertaça Cândido de Oliveira as Ronaldo establishes himself in the senior squad.',
  },
  {
    date: '14 Aug 2002',
    title: 'Senior debut against Inter Milan',
    detail: 'Aged 17, he enters a UEFA Champions League qualifying match in Lisbon.',
  },
  {
    date: '7 Oct 2002',
    title: 'Two goals on league home debut',
    detail: 'The brace against Moreirense makes him impossible to ignore.',
  },
  {
    date: '6 Aug 2003',
    title: 'The friendly that changes history',
    detail: 'Sporting beat Manchester United 3—1; Ferguson decides United must sign the teenager.',
  },
  {
    date: '12 Aug 2003',
    title: 'Transfer to Manchester United',
    detail: 'Sporting lose a prodigy, and world football gains the CR7 story.',
  },
]

export default function SportingPage() {
  useSeo({
    title: 'Sporting CP · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s Sporting CP origin: 31 senior appearances, 5 goals, the 2002 Supertaça and the transfer to Manchester United.',
    canonicalPath: '/sporting-cp',
  })

  return (
    <main className="page-shell" id="main-content">
      <ChapterHero chapter={chapterMap['sporting-cp']} />

      <section className="section" aria-labelledby="origin">
        <div className="container split split--image-right">
          <Reveal>
            <span className="eyebrow">
              <Route size={15} aria-hidden="true" /> Origin coordinates
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.6vw, 3rem)', marginTop: '0.8rem' }} id="origin">
              Madeira → Lisbon → the world
            </h2>
            <p className="lede" style={{ marginTop: '1.3rem' }}>
              Sporting’s academy gave Ronaldo the technical base and competitive pressure that shaped his
              first professional identity. In one senior season he moved from academy promise to a Manchester
              United transfer target.
            </p>
            <ul className="milestone-list" style={{ marginTop: '1.7rem' }}>
              {milestones.map((milestone) => (
                <li key={milestone.title}>
                  <time>{milestone.date}</time>
                  <div>
                    <strong>{milestone.title}</strong>
                    <p>{milestone.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="sporting-museum"
              alt="A Cristiano Ronaldo display in the Sporting CP museum, recording his Lisbon origin."
              ratio="4 / 3"
              objectPosition="50% 38%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="academy">
        <div className="container">
          <SectionHeading
            eyebrow="The beginning"
            title="A senior season compressed into proof"
            description="The numbers were small; the trajectory was not. Sporting CP remains the foundation of every later record."
            id="academy"
          />
          <div className="grid-3">
            <Reveal>
              <article className="card">
                <span className="card__icon">
                  <GraduationCap size={20} aria-hidden="true" />
                </span>
                <h3>Academy to first team</h3>
                <p>
                  After entering Sporting’s academy in 1997, Ronaldo progressed through the youth levels and
                  reached the senior first team in 2002.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="card">
                <span className="card__icon">
                  <Landmark size={20} aria-hidden="true" />
                </span>
                <h3>Historic club identity</h3>
                <p>
                  The green-and-white Lisbon environment demanded discipline and technical courage — traits
                  visible throughout the next two decades.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="card">
                <span className="card__icon">
                  <Route size={20} aria-hidden="true" />
                </span>
                <h3>Exit at the right time</h3>
                <p>
                  One senior season, five goals and one major domestic honour created the evidence United
                  needed to act.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="jersey-strip" style={{ marginTop: '2.2rem' }}>
            <div
              className="jersey"
              style={{ '--swatch': '#0f6b41', '--swatch-ink': '#f6f3ec' } as CSSProperties}
            >
              2002—03 Home
              <small>Sporting green & white</small>
            </div>
            <div
              className="jersey"
              style={{ '--swatch': '#f6f3ec', '--swatch-ink': '#0f6b41' } as CSSProperties}
            >
              2002—03 Away
              <small>White identity</small>
            </div>
            <div
              className="jersey"
              style={{ '--swatch': '#0a0f0c', '--swatch-ink': '#f6f3ec' } as CSSProperties}
            >
              Youth path
              <small>Sporting academy</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="next-united">
        <div className="container card" style={{ display: 'grid', gap: '1.2rem' }}>
          <span className="eyebrow">Next chapter</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.7rem)' }} id="next-united">
            Manchester United: two eras, one transformation
          </h2>
          <p className="lede">
            The Lisbon experiment becomes the Old Trafford project — from raw winger to Ballon d’Or winner.
          </p>
          <Link to="/manchester-united" className="btn btn--gold" style={{ justifySelf: 'start' }}>
            Open Manchester United
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
