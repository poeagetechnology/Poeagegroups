import { useLocation } from 'react-router'
import { legal } from '../data/legal.js'
import { CONTENT_UPDATED } from '../config/site.js'
import { analyticsConfigured } from '../lib/analytics.js'
import { Button, PageHeader, formatDate } from '../components/ui.jsx'
import RichText from '../components/RichText.jsx'

const slugOf = (p) => p.split('/').filter(Boolean)[0]
const crumbsFor = (d, slug) => [{ name: d.title, path: `/${slug}/` }]

export const handle = {
  seo: ({ pathname }) => {
    const slug = slugOf(pathname)
    const d = legal[slug]
    return { path: `/${slug}/`, title: `${d.title} | Poeage Group`, description: d.description, breadcrumbs: crumbsFor(d, slug) }
  },
}

export function Component() {
  const slug = slugOf(useLocation().pathname)
  const d = legal[slug]
  return (
    <>
      <PageHeader crumbs={crumbsFor(d, slug)} title={d.title}><p>{d.intro}</p><p className="text-base">Last updated {formatDate(CONTENT_UPDATED)}</p></PageHeader>
      <div className="border-t border-line bg-white py-16"><div className="wrap"><div className="max-w-3xl">
        <RichText blocks={d.blocks} />
        {slug === 'cookie-policy' && analyticsConfigured && <Button type="button" className="mt-10" onClick={() => window.dispatchEvent(new Event('poeage:cookie-settings'))}>Change cookie choice</Button>}
      </div></div></div>
    </>
  )
}
