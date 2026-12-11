import type { CSSProperties } from 'react'
import { Maximize2 } from 'lucide-react'
import { getMediaAsset, type MediaAssetId } from '../../data/media'
import { useLightbox } from './lightbox-context'

interface EditorialImageProps {
  assetId: MediaAssetId
  alt?: string
  caption?: string
  priority?: boolean
  className?: string
  sizes?: string
  ratio?: string
  credit?: boolean
  frame?: 'plain' | 'plate' | 'portrait' | 'bleed'
}

/**
 * Responsive editorial plate. Uses the 640/1280 WebP variants, reserves layout
 * space with width/height, blurs in from the manifest placeholder and opens the
 * accessible lightbox with full credit information.
 */
export function EditorialImage({
  assetId,
  alt,
  caption,
  priority = false,
  className,
  sizes = '(max-width: 720px) 100vw, 60vw',
  ratio = '4 / 3',
  credit = true,
  frame = 'plate',
}: EditorialImageProps) {
  const asset = getMediaAsset(assetId)
  const openLightbox = useLightbox()
  const variant = asset.variants['1280']
  const label = alt ?? asset.title

  const item = {
    id: asset.id,
    src: variant.src,
    srcSet: `${asset.variants['640'].src} 640w, ${variant.src} 1280w`,
    width: variant.width,
    height: variant.height,
    alt: label,
    caption: caption ?? asset.title,
    credit: `Photograph: ${asset.artist} · ${asset.license}`,
    sourcePage: asset.sourcePage,
  }

  return (
    <figure
      className={`editorial-image editorial-image--${frame} ${className ?? ''}`}
      style={{ '--ratio': ratio } as CSSProperties}
    >
      <button
        type="button"
        className="editorial-image__button"
        onClick={() => openLightbox([item])}
        aria-label={`View larger: ${label}`}
      >
        <img
          src={variant.src}
          srcSet={item.srcSet}
          sizes={sizes}
          width={variant.width}
          height={variant.height}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={{ background: asset.blurDataURL }}
        />
        <span className="editorial-image__zoom" aria-hidden="true">
          <Maximize2 size={16} />
        </span>
      </button>
      {(caption || credit) && (
        <figcaption>
          {caption ? <span className="editorial-image__caption">{caption}</span> : null}
          {credit ? (
            <a
              className="editorial-image__credit"
              href={asset.sourcePage}
              target="_blank"
              rel="noreferrer noopener external"
            >
              {asset.artist} · {asset.license}
            </a>
          ) : null}
        </figcaption>
      )}
    </figure>
  )
}
