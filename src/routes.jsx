import Layout from './components/Layout.jsx'

// `id` is the source path so prerender.js can preload the right chunk.
const page = (path, file, load) => ({ path, id: `src/pages/${file}.jsx`, lazy: load })

export const routes = [
  {
    path: '/',
    id: 'layout',
    Component: Layout,
    children: [
      { ...page(undefined, 'Home', () => import('./pages/Home.jsx')), index: true },
      page('our-companies', 'Companies', () => import('./pages/Companies.jsx')),
      page('companies/:slug', 'Company', () => import('./pages/Company.jsx')),
      page('about-group', 'About', () => import('./pages/About.jsx')),
      page('industries', 'Industries', () => import('./pages/Industries.jsx')),
      page('leadership', 'Leadership', () => import('./pages/Leadership.jsx')),
      page('innovation', 'Innovation', () => import('./pages/Innovation.jsx')),
      page('insights', 'Insights', () => import('./pages/Insights.jsx')),
      page('insights/:slug', 'Article', () => import('./pages/Article.jsx')),
      page('careers', 'Careers', () => import('./pages/Careers.jsx')),
      page('careers/:slug', 'Job', () => import('./pages/Job.jsx')),
      page('contact', 'Contact', () => import('./pages/Contact.jsx')),
      ...['privacy-policy', 'terms-and-conditions', 'cookie-policy'].map((slug) => ({
        path: slug, id: `src/pages/Legal.jsx#${slug}`, lazy: () => import('./pages/Legal.jsx'),
      })),
      page('*', 'NotFound', () => import('./pages/NotFound.jsx')),
    ],
  },
]
