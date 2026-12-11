import { createContext, useContext } from 'react'

export interface LightboxItem {
  id: string
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
  caption?: string
  credit?: string
  sourcePage?: string
}

export type OpenLightbox = (items: LightboxItem[], startIndex?: number) => void

export const LightboxContext = createContext<OpenLightbox>(() => undefined)

export function useLightbox(): OpenLightbox {
  return useContext(LightboxContext)
}
