import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Play, X, Youtube } from 'lucide-react'
import { getMediaAsset, type MediaAssetId } from '../../data/media'
import type { ArchiveLink, VerifiedVideo } from '../../data/videos'

interface FilmProps {
  video: VerifiedVideo
  posterAsset: MediaAssetId
}

/**
 * Mode B — a verified official film. The modal uses YouTube's privacy-enhanced
 * player with its own native controls. We never overlay a fake seek bar.
 */
export function VerifiedFilm({ video, posterAsset }: FilmProps) {
  const [open, setOpen] = useState(false)
  const asset = getMediaAsset(posterAsset)
  const variant = asset.variants['1280']
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function close() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <article className="film-card">
        <button
          ref={triggerRef}
          type="button"
          className="film-card__trigger"
          onClick={() => setOpen(true)}
        >
          <span className="sr-only">Play verified official film: {video.title}. </span>
          <img
            src={variant.src}
            srcSet={`${asset.variants['640'].src} 640w, ${variant.src} 1280w`}
            sizes="(max-width: 780px) 100vw, 58vw"
            width={variant.width}
            height={variant.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span className="film-card__scrim" aria-hidden="true" />
          <span className="film-card__play" aria-hidden="true">
            <Play size={22} />
          </span>
          <span className="film-card__channel">{video.channel} · official</span>
        </button>

        <div className="film-card__body">
          <div className="film-card__meta">
            <span className="eyebrow">Verified official film</span>
            <span>{video.published}</span>
          </div>
          <h3>{video.title}</h3>
          <p>{video.description}</p>
          <div className="film-card__actions">
            <button type="button" className="button button--quiet" onClick={() => setOpen(true)}>
              <Play size={15} aria-hidden="true" /> Watch the film
            </button>
            <a
              className="text-link"
              href={video.watchUrl}
              target="_blank"
              rel="noreferrer noopener external"
            >
              Watch on YouTube <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
          <p className="film-card__verification">
            <Check size={13} aria-hidden="true" /> ID and channel checked {video.verifiedAt}
          </p>
        </div>
      </article>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="cinema-modal"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.26 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) close()
            }}
          >
            <div
              className="cinema-modal__panel"
              role="dialog"
              aria-modal="true"
              aria-label={`${video.title} — official film`}
            >
              <div className="cinema-modal__head">
                <div>
                  <span className="eyebrow">{video.channel}</span>
                  <h2>{video.title}</h2>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="cinema-modal__close"
                  onClick={close}
                  aria-label="Close film"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="cinema-modal__frame">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="cinema-modal__foot">
                <p>{video.context}</p>
                <a
                  className="text-link"
                  href={video.watchUrl}
                  target="_blank"
                  rel="noreferrer noopener external"
                >
                  <Youtube size={15} aria-hidden="true" /> If the embed is blocked, watch at source
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

export function ArchiveLinkCard({ link }: { link: ArchiveLink }) {
  return (
    <a
      className="archive-link"
      href={link.url}
      target="_blank"
      rel="noreferrer noopener external"
    >
      <span className="archive-link__channel">{link.channel}</span>
      <span className="archive-link__title">{link.title}</span>
      <span className="archive-link__description">{link.description}</span>
      <span className="archive-link__cta">
        Open official archive <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </a>
  )
}
