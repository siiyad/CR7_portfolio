import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react'
import { LightboxContext, type LightboxItem, type OpenLightbox } from './lightbox-context'

export type { LightboxItem } from './lightbox-context'

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LightboxItem[] | null>(null)
  const [index, setIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  const reduced = useReducedMotion()

  const open = useCallback<OpenLightbox>((nextItems, startIndex = 0) => {
    restoreRef.current = document.activeElement as HTMLElement | null
    setItems(nextItems)
    setIndex(startIndex)
  }, [])

  const close = useCallback(() => {
    setItems(null)
    restoreRef.current?.focus?.()
  }, [])

  const step = useCallback(
    (direction: 1 | -1) => {
      setItems((current) => {
        if (!current) return current
        setIndex((currentIndex) => (currentIndex + direction + current.length) % current.length)
        return current
      })
    },
    [],
  )

  useEffect(() => {
    if (!items) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [items, close, step])

  const active = items?.[index]

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <AnimatePresence>
        {items && active ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph ${index + 1} of ${items.length}: ${active.alt}`}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className="lightbox__bar">
              <span className="lightbox__count">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                ref={closeRef}
                type="button"
                className="lightbox__close"
                onClick={close}
                aria-label="Close photograph"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__stage">
              {items.length > 1 ? (
                <button
                  type="button"
                  className="lightbox__arrow lightbox__arrow--prev"
                  onClick={() => step(-1)}
                  aria-label="Previous photograph"
                >
                  <ArrowLeft size={26} aria-hidden="true" />
                </button>
              ) : null}

              <motion.figure
                key={active.id}
                className="lightbox__figure"
                initial={reduced ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={active.src}
                  srcSet={active.srcSet}
                  sizes="92vw"
                  width={active.width}
                  height={active.height}
                  alt={active.alt}
                />
                <figcaption>
                  {active.caption ? <p>{active.caption}</p> : null}
                  <div className="lightbox__credit">
                    {active.credit ? <span>{active.credit}</span> : null}
                    {active.sourcePage ? (
                      <a href={active.sourcePage} target="_blank" rel="noreferrer noopener external">
                        Source <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </figcaption>
              </motion.figure>

              {items.length > 1 ? (
                <button
                  type="button"
                  className="lightbox__arrow lightbox__arrow--next"
                  onClick={() => step(1)}
                  aria-label="Next photograph"
                >
                  <ArrowRight size={26} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}
