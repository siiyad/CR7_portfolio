import type { CSSProperties } from 'react'
import { getMediaAsset, type MediaAssetId } from '../../data/media'

interface EditorialImageProps {
  assetId: MediaAssetId
  alt: string
  sizes?: string
  objectPosition?: string
  ratio?: string
  className?: string
  priority?: boolean
  showCredit?: boolean
}

export function EditorialImage({
  assetId,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  objectPosition = '50% 22%',
  ratio = '4 / 5',
  className = '',
  priority = false,
  showCredit = true,
}: EditorialImageProps) {
  const asset = getMediaAsset(assetId)
  const small = asset.variants['640']
  const large = asset.variants['1280']

  return (
    <figure className={`image-frame ${className}`} style={{ '--image-ratio': ratio } as CSSProperties}>
      <img
        src={large.src}
        srcSet={`${small.src} ${small.width}w, ${large.src} ${large.width}w`}
        sizes={sizes}
        width={large.width}
        height={large.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ background: asset.blurDataURL, objectPosition, aspectRatio: ratio }}
      />
      {showCredit ? (
        <figcaption className="image-credit">
          <a href={asset.sourcePage} target="_blank" rel="noreferrer noopener external">
            {asset.artist} · {asset.license}
          </a>
        </figcaption>
      ) : null}
    </figure>
  )
}
