import type { CSSProperties, ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Play } from 'lucide-react'
import type { Chapter } from '../../data/chapters'
import { getMediaAsset } from '../../data/media'

interface ChapterHeroProps {
  chapter: Chapter
  children?: ReactNode
}

/**
 * Shared chapter opening. The composition primitives are shared; the palette,
 * image, statement and page body after it are not. CSS receives the chapter's
 * atmospheric tokens rather than a single global gold theme.
 */
export function ChapterHero({ chapter, children }: ChapterHeroProps) {
  const asset = getMediaAsset(chapter.imageAsset)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 0.18], ['0%', reduced ? '0%' : '6%'])
  const imageVariant = asset.variants['1280']

  return (
    <section
      className={`chapter-hero chapter-hero--${chapter.id}`}
      style={
        {
          '--accent': chapter.palette.accent,
          '--accent-soft': chapter.palette.accentSoft,
          '--page-bg': chapter.palette.bg,
          '--surface': chapter.palette.surface,
          '--ink': chapter.palette.ink,
          '--muted': chapter.palette.muted,
          '--line': chapter.palette.line,
          '--secondary': chapter.palette.secondary,
          '--object-position': chapter.objectPosition,
        } as CSSProperties
      }
    >
      <motion.div className="chapter-hero__media" style={{ y: backgroundY }}>
        <img
          src={imageVariant.src}
          alt={chapter.imageAlt}
          width={imageVariant.width}
          height={imageVariant.height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          style={{ background: asset.blurDataURL }}
        />
      </motion.div>
      <div className="chapter-hero__scrim" aria-hidden="true" />

      <div className="container chapter-hero__inner">
        <div className="chapter-hero__meta">
          <span className="chapter-hero__index">{chapter.chapterNumber}</span>
          <span>{chapter.years}</span>
          <span>{chapter.location}</span>
        </div>

        <div className="chapter-hero__title-block">
          <span className="eyebrow">{chapter.fullName}</span>
          <h1 className="chapter-hero__statement">{chapter.statement}</h1>
          <p className="chapter-hero__summary">{chapter.summary}</p>
          <p className="chapter-hero__motif">{chapter.motif}</p>
        </div>

        <div className="chapter-hero__actions">
          {children}
          <a
            className="text-link"
            href={chapter.archiveUrl}
            target="_blank"
            rel="noreferrer noopener external"
          >
            <Play size={13} aria-hidden="true" />
            {chapter.archiveLabel}
          </a>
        </div>

        <dl className="chapter-hero__stats">
          {chapter.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                {stat.value}
                {stat.note ? <span>{stat.note}</span> : null}
              </dd>
            </div>
          ))}
        </dl>

        <div className="chapter-hero__foot">
          <a
            className="chapter-hero__credit"
            href={asset.sourcePage}
            target="_blank"
            rel="noreferrer noopener external"
          >
            Photograph: {asset.artist} · {asset.license}
          </a>
          <span className="chapter-hero__scroll">
            Scroll <ArrowDownRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  )
}
