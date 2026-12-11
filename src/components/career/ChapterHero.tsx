import type { CSSProperties, ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { Chapter } from '../../data/chapters'
import { getMediaAsset } from '../../data/media'

interface ChapterHeroProps {
  chapter: Chapter
  children?: ReactNode
}

export function ChapterHero({ chapter, children }: ChapterHeroProps) {
  const asset = getMediaAsset(chapter.imageAsset)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 0.12], ['0%', reduced ? '0%' : '7%'])

  return (
    <section
      className={`page-hero ${chapter.layout === 'light' ? 'light-canvas' : ''} ${
        chapter.layout === 'minimal' ? 'minimal-dark' : ''
      }`}
      style={
        {
          '--accent': chapter.accent,
          '--accent-rgb': chapter.accentRgb,
          '--object-position': chapter.objectPosition,
        } as CSSProperties
      }
    >
      <motion.div className="page-hero__bg" style={{ y: backgroundY }}>
        <img
          src={asset.variants['1280'].src}
          alt={chapter.imageAlt}
          width={asset.variants['1280'].width}
          height={asset.variants['1280'].height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          style={{ background: asset.blurDataURL }}
        />
      </motion.div>

      <div className="container page-hero__content">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <span className="chip">{chapter.chapterNumber}</span>
          <span className="chip">{chapter.years}</span>
          <span className="chip">{chapter.location}</span>
        </div>
        <div>
          <span className="eyebrow">{chapter.menuLabel}</span>
          <h1 className="page-title" style={{ marginTop: '0.8rem' }}>
            {chapter.fullName}
          </h1>
        </div>
        <p className="lede">{chapter.summary}</p>
        {children}
        <div className="chapter-stats">
          {chapter.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              {stat.note ? <small>{stat.note}</small> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="hero-caption">
        <a href={asset.sourcePage} target="_blank" rel="noreferrer noopener external">
          Photograph: {asset.artist} · {asset.license}
        </a>
      </div>
    </section>
  )
}
