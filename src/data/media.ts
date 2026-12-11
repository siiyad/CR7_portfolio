import rawManifest from './media-manifest.json'

export type MediaAssetId =
  | 'portugal-hero'
  | 'portugal-action'
  | 'sporting-museum'
  | 'united-first'
  | 'united-second'
  | 'real-madrid'
  | 'real-madrid-action'
  | 'juventus'
  | 'al-nassr'
  | 'ballon-dor'

export interface MediaVariant {
  src: string
  width: number
  height: number
}

export interface MediaAsset {
  id: string
  title: string
  sourcePage: string
  artist: string
  license: string
  licenseUrl: string
  modifications: string
  originalSize: number[]
  variants: Record<string, MediaVariant>
  blurDataURL: string
}

const manifest = rawManifest as Record<MediaAssetId, MediaAsset>

export function getMediaAsset(id: MediaAssetId): MediaAsset {
  return manifest[id]
}

export const mediaCredits: MediaAsset[] = Object.values(manifest)
