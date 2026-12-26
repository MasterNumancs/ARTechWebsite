import { useEffect } from 'react'
import { pageSeo, site, siteUrl } from '../data/site'

const shareImage = `${siteUrl}/img/logo-mark.png`

function ensureMeta({ name, property }) {
  const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    if (name) tag.setAttribute('name', name)
    if (property) tag.setAttribute('property', property)
    document.head.appendChild(tag)
  }
  return tag
}

function ensureCanonical() {
  let tag = document.head.querySelector('link[rel="canonical"]')
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', 'canonical')
    document.head.appendChild(tag)
  }
  return tag
}

export default function usePageTitle(pageKey) {
  useEffect(() => {
    const seo = (pageKey && pageSeo[pageKey]) || pageSeo.home
    const title = seo.title || (pageKey ? `${pageKey} | ${site.name}` : site.name)
    const description = seo.description || ''
    const path = seo.path || '/'
    const url = path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`

    document.title = title
    ensureMeta({ name: 'description' }).setAttribute('content', description)
    ensureCanonical().setAttribute('href', url)

    ensureMeta({ property: 'og:title' }).setAttribute('content', title)
    ensureMeta({ property: 'og:description' }).setAttribute('content', description)
    ensureMeta({ property: 'og:type' }).setAttribute('content', 'website')
    ensureMeta({ property: 'og:url' }).setAttribute('content', url)
    ensureMeta({ property: 'og:image' }).setAttribute('content', shareImage)
    ensureMeta({ name: 'twitter:card' }).setAttribute('content', 'summary')
    ensureMeta({ name: 'twitter:title' }).setAttribute('content', title)
    ensureMeta({ name: 'twitter:description' }).setAttribute('content', description)
    ensureMeta({ name: 'twitter:image' }).setAttribute('content', shareImage)
  }, [pageKey])
}
