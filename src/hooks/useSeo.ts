import { useEffect } from 'react'

interface SeoOptions {
  title: string
  description: string
  image?: string
  canonicalPath: string
}

function setMeta(selector: string, attribute: 'content', value: string) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

export function useSeo({ title, description, image, canonicalPath }: SeoOptions) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', `https://cr7-the-legacy.vercel.app${canonicalPath}`)
    if (image) setMeta('meta[property="og:image"]', 'content', image)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `https://cr7-the-legacy.vercel.app${canonicalPath}`
  }, [title, description, image, canonicalPath])
}
