import { useEffect } from 'react'
import { group } from '../config/site.js'
import { abs, graphFor } from './schema.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ogImage = (seo) => abs(`/og/${seo.image ?? 'home'}.jpg`)
const robots = (seo) => (seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1')

function metaEntries(seo) {
  return [
    ['name', 'description', seo.description],
    ['name', 'robots', robots(seo)],
    ['property', 'og:site_name', group.name],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:type', seo.ogType ?? 'website'],
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['property', 'og:url', abs(seo.path)],
    ['property', 'og:image', ogImage(seo)],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', seo.imageAlt ?? `${group.name}: ${group.statement}`],
    ['name', 'twitter:card', 'summary_large_image'],
  ]
}

// Used by scripts/prerender.js to write the static <head>.
export function renderHead(seo, { googleVerification, bingVerification } = {}) {
  return [
    `<title>${esc(seo.title)}</title>`,
    ...metaEntries(seo).map(([k, n, v]) => `<meta ${k}="${n}" content="${esc(v)}" />`),
    seo.noindex ? '' : `<link rel="canonical" href="${abs(seo.path)}" />`,
    googleVerification ? `<meta name="google-site-verification" content="${esc(googleVerification)}" />` : '',
    bingVerification ? `<meta name="msvalidate.01" content="${esc(bingVerification)}" />` : '',
    `<script type="application/ld+json" id="ld">${JSON.stringify(graphFor(seo)).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}

// Keeps the head in step during client-side navigation.
export function useSeo(seo) {
  useEffect(() => {
    if (!seo) return
    document.title = seo.title
    for (const [key, name, value] of metaEntries(seo)) {
      let el = document.head.querySelector(`meta[${key}="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(key, name)
        document.head.append(el)
      }
      el.setAttribute('content', value)
    }
    let link = document.head.querySelector('link[rel="canonical"]')
    if (seo.noindex) link?.remove()
    else {
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.append(link)
      }
      link.href = abs(seo.path)
    }
    const ld = document.getElementById('ld')
    if (ld) ld.textContent = JSON.stringify(graphFor(seo))
  }, [seo])
}
