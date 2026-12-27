// Light summary of the eight brands. Imported everywhere, so keep it small.
// Full page content lives in brand-details.js.
export const brands = [
  {
    slug: 'technology',
    name: 'Poeage Technology',
    category: 'Technology & Innovation',
    accent: '#06B6D4',
    summary: 'Robotics, artificial intelligence, industrial automation and enterprise software, engineered around how a business actually runs.',
    model: 'An articulated robot arm beside a small neural network of linked nodes',
  },
  {
    slug: 'builders',
    name: 'Poeage Builders',
    category: 'Construction & Infrastructure',
    accent: '#E08A1E',
    summary: 'Residential and commercial construction, civil engineering and construction management.',
    model: 'A tower under construction with exposed floors and a tower crane',
  },
  {
    slug: 'nexus',
    name: 'Poeage Nexus',
    category: 'Manpower & Consulting',
    accent: '#0F9D8A',
    summary: 'Recruitment, staffing and workforce consulting for employers who need the right people in place.',
    model: 'A circle of figures joined to one another by connecting lines',
  },
  {
    slug: 'hub',
    name: 'Poeage Hub',
    category: 'Marketplace & E-Commerce',
    accent: '#E4572E',
    summary: 'A multi-vendor marketplace where independent sellers manage their own catalogue and buyers see one shop.',
    model: 'A small storefront with an awning, surrounded by floating parcels and a shopping bag',
  },
  {
    slug: 'web-services',
    name: 'Poeage Web Services',
    category: 'Web & Digital Services',
    accent: '#2F6BFF',
    summary: 'Website design, development and maintenance, from company sites to online stores.',
    model: 'An open laptop with browser windows and a phone floating beside it',
  },
  {
    slug: 'it-solutions',
    name: 'Poeage IT Solutions',
    category: 'IT & Enterprise Solutions',
    accent: '#5B6B86',
    summary: 'IT consulting, software implementation, integration and infrastructure support for growing organisations.',
    model: 'Server racks with status lights, linked to a cloud above them',
  },
  {
    slug: 'digital-marketing',
    name: 'Poeage Digital Marketing',
    category: 'SEO, Advertising & Digital Growth',
    accent: '#D6336C',
    summary: 'Search, advertising, social media and campaigns measured by the enquiries they bring in.',
    model: 'A megaphone in front of a rising bar chart and trend arrow',
  },
  {
    slug: 'crm',
    name: 'Poeage CRM',
    category: 'Customer Relationship Management',
    accent: '#2E9E5B',
    summary: 'One place to record every enquiry, see who owns it and know what should happen next.',
    model: 'A sales dashboard with a ring chart and pipeline columns, orbited by contact cards',
  },
].map((b, i) => ({ ...b, number: i + 1, path: `/companies/${b.slug}/` }))

export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]))
