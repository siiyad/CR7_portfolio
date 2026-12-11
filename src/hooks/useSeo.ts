import { useEffect } from 'react'
import { absoluteUrl, seoDefaults, siteConfig, socialImageUrl } from '../config/site'

interface SeoOptions {
  title: string
  description: string
  image?: string
  canonicalPath: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

function setMeta(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function ensureMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
    document.head.appendChild(element)
  }
}

function setProperty(property: string, content: string) {
  ensureMeta(`meta[property="${property}"]`, { property })
  setMeta(`meta[property="${property}"]`, 'content', content)
}

function setName(name: string, content: string) {
  ensureMeta(`meta[name="${name}"]`, { name })
  setMeta(`meta[name="${name}"]`, 'content', content)
}

/**
 * Route-level metadata. All absolute URLs derive from the single canonical origin
 * in src/config/site.ts, so a hostname change cannot leave half the site behind.
 */
export function useSeo({
  title,
  description,
  image,
  canonicalPath,
  type = 'website',
  noIndex = false,
}: SeoOptions) {
  useEffect(() => {
    const url = absoluteUrl(canonicalPath)
    const imageUrl = image ?? socialImageUrl

    document.title = title
    setName('description', description)
    setName('robots', noIndex ? 'noindex, nofollow' : 'index, follow')

    setProperty('og:type', type)
    setProperty('og:title', title)
    setProperty('og:description', description)
    setProperty('og:url', url)
    setProperty('og:image', imageUrl)
    setProperty('og:image:alt', siteConfig.socialImage.alt)
    setProperty('og:site_name', siteConfig.name)
    setProperty('og:locale', siteConfig.locale)

    setName('twitter:card', 'summary_large_image')
    setName('twitter:title', title)
    setName('twitter:description', description)
    setName('twitter:image', imageUrl)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    const fallbackTitle = seoDefaults.title
    return () => {
      document.title = fallbackTitle
    }
  }, [title, description, image, canonicalPath, type, noIndex])
}
