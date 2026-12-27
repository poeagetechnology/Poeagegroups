import { SITE_URL, group, registeredCompany } from '../config/site.js'
import { brands, brandBySlug } from '../data/brands.js'

export const abs = (path) => (path.startsWith('http') ? path : SITE_URL + path)
const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`
const FOUNDER_ID = `${SITE_URL}/leadership/#founder`
const brandId = (slug) => abs(`/companies/${slug}/#brand`)
const LEGAL_ID = `${registeredCompany.url}#organization`
const { erode } = group.offices

const address = {
  '@type': 'PostalAddress',
  streetAddress: erode.street,
  addressLocality: erode.locality,
  addressRegion: erode.region,
  postalCode: erode.postalCode,
  addressCountry: 'IN',
}

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: group.name,
  alternateName: group.alternateNames,
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
  image: abs('/og/home.jpg'),
  description: group.description,
  slogan: group.statement,
  email: group.email,
  telephone: group.phoneHref,
  address,
  founder: { '@id': FOUNDER_ID },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: group.phoneHref, email: group.email, areaServed: 'IN', availableLanguage: ['en', 'ta'] },
  brand: brands.map((b) => ({ '@type': 'Brand', '@id': brandId(b.slug), name: b.name, url: abs(b.path) })),
  ...(group.social.length ? { sameAs: group.social } : {}),
  ...(registeredCompany.parentRelationshipVerified ? { subOrganization: { '@id': LEGAL_ID } } : {}),
})

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${SITE_URL}/`,
  name: group.name,
  alternateName: 'Poeage',
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
})

export const founder = () => ({
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: group.founder.name,
  honorificPrefix: group.founder.prefix,
  jobTitle: `Founder, ${group.name}`,
  url: abs('/leadership/'),
  worksFor: { '@id': ORG_ID },
})

export const legalCompany = () => ({
  '@type': 'Organization',
  '@id': LEGAL_ID,
  name: 'Poeage Technology',
  legalName: registeredCompany.legalName,
  url: registeredCompany.url,
  sameAs: registeredCompany.sameAs,
  founder: { '@id': FOUNDER_ID },
  brand: { '@id': brandId('technology') },
  ...(registeredCompany.parentRelationshipVerified ? { parentOrganization: { '@id': ORG_ID } } : {}),
})

export const brandNode = (slug, details) => {
  const b = brandBySlug[slug]
  return {
    '@type': 'Brand',
    '@id': brandId(slug),
    name: b.name,
    description: details.definition,
    url: abs(b.path),
    logo: abs('/icon-512.png'),
    ...(details.publicUrl ? { sameAs: [details.publicUrl] } : {}),
  }
}

export const serviceNodes = (slug, details) =>
  details.services.map((s) => ({
    '@type': 'Service',
    name: s.name,
    description: s.text,
    serviceType: s.name,
    provider: { '@id': slug === registeredCompany.brand ? LEGAL_ID : ORG_ID },
    brand: { '@id': brandId(slug) },
    areaServed: { '@type': 'State', name: 'Tamil Nadu' },
  }))

export const localBusiness = () => ({
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/contact/#erode-office`,
  name: `${group.name}, Erode office`,
  parentOrganization: { '@id': ORG_ID },
  url: abs('/contact/'),
  image: abs('/og/home.jpg'),
  telephone: group.phoneHref,
  email: group.email,
  address,
  hasMap: erode.mapUrl,
})

export const itemList = (name, items) => ({
  '@type': 'ItemList',
  name,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.path) })),
})

export const articleNode = (a, path) => ({
  '@type': 'BlogPosting',
  '@id': abs(`${path}#article`),
  headline: a.title,
  description: a.description,
  image: abs(`/og/${a.brands[0]}.jpg`),
  datePublished: a.published,
  dateModified: a.updated,
  articleSection: a.category,
  inLanguage: 'en-IN',
  author: { '@type': 'Organization', '@id': ORG_ID, name: group.name, url: `${SITE_URL}/` },
  publisher: { '@id': ORG_ID },
  mainEntityOfPage: { '@id': abs(`${path}#webpage`) },
  about: a.brands.map((b) => ({ '@id': brandId(b) })),
})

export const jobNode = (job) => ({
  '@type': 'JobPosting',
  title: job.title,
  description: job.descriptionHtml,
  datePosted: job.posted,
  validThrough: job.validThrough,
  employmentType: job.employmentType,
  hiringOrganization: { '@id': ORG_ID },
  jobLocation: { '@type': 'Place', address },
  directApply: true,
})

export function graphFor(seo) {
  const url = abs(seo.path)
  const crumbs = seo.breadcrumbs ?? []
  const page = {
    '@type': seo.pageType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': SITE_ID },
    ...(seo.about ? { about: { '@id': seo.about === 'group' ? ORG_ID : brandId(seo.about) } } : {}),
    ...(seo.mainEntity ? { mainEntity: { '@id': seo.mainEntity === 'group' ? ORG_ID : FOUNDER_ID } } : {}),
    ...(crumbs.length ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  }
  const nodes = [organization(), website(), founder(), page]
  if (crumbs.length) {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': [...nodes, ...(seo.schema ?? [])] }
}
