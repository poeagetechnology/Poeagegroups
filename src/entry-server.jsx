import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from './routes.jsx'
import { resolveSeo } from './lib/resolve-seo.js'
import { renderHead } from './lib/seo.js'
import { SITE_URL, CONTENT_UPDATED, group } from './config/site.js'
import { brands } from './data/brands.js'
import { brandDetails } from './data/brand-details.js'
import { articles, articlePath } from './data/articles/index.js'
import { jobs, groupFaqs } from './data/company.js'

export { SITE_URL, group, brands, brandDetails, articles, articlePath, groupFaqs }

export const pages = [
  ...['/', '/our-companies/', '/about-group/', '/industries/', '/leadership/', '/innovation/', '/insights/', '/careers/', '/contact/', '/privacy-policy/', '/terms-and-conditions/', '/cookie-policy/'].map((path) => ({ path, lastmod: CONTENT_UPDATED })),
  ...brands.map((b) => ({ path: b.path, lastmod: CONTENT_UPDATED })),
  ...articles.map((a) => ({ path: articlePath(a), lastmod: a.updated })),
  ...jobs.map((j) => ({ path: `/careers/${j.slug}/`, lastmod: j.posted })),
]

const handler = createStaticHandler(routes)

export async function render(path, env) {
  const context = await handler.query(new Request(SITE_URL + path))
  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />)
  const seo = resolveSeo(router.state.matches, context.loaderData)
  return { html, seo, head: renderHead(seo, env), routeIds: router.state.matches.map((m) => m.route.id) }
}
