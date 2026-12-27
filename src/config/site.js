// Single source of truth for corporate facts. Every page, the JSON-LD, llms.txt
// and the footer read from here. See docs/CONTENT-VERIFICATION.md for the source
// of each fact and for what still needs sign-off.

export const SITE_URL = 'https://www.poeage.com'
export const CONTENT_UPDATED = '2026-12-28'

export const group = {
  name: 'Poeage Group',
  alternateNames: ['Poeage Groups', "Poeage Group's", 'Poeage'],
  statement: 'Building Businesses. Connecting Industries. Creating the Future.',
  headline: 'One Vision. Eight Brands. Infinite Possibilities.',
  intro:
    'Poeage Group brings together technology, construction, consulting, commerce and digital innovation through a connected ecosystem of specialized business brands.',
  description:
    'Poeage Group is a multi-industry business group based in Erode, Tamil Nadu, India. It works through eight specialised brands covering technology, construction, manpower consulting, e-commerce, web services, enterprise IT, digital marketing and CRM.',
  email: 'info@poeage.com',
  phone: '+91 80568 89616',
  phoneHref: '+918056889616',
  founder: {
    name: 'Gowrishankar Gunasekaran',
    prefix: 'Mr.',
    role: 'Founder',
  },
  offices: {
    erode: {
      label: 'Erode, Tamil Nadu',
      kind: 'Main office',
      street: '36A, Main Road, Kavandhapadi',
      locality: 'Erode',
      region: 'Tamil Nadu',
      postalCode: '638455',
      note: 'The group’s physical office. Please call before visiting so the right person is available.',
      mapUrl: 'https://maps.app.goo.gl/vSACbdNxtd5eqruD8',
      mapQuery: '36A, Main Road, Kavandhapadi, Erode, Tamil Nadu 638455',
    },
    chennai: {
      label: 'Guindy, Chennai',
      kind: 'Corporate e-office',
      note: 'For correspondence and online coordination. This is not a staffed walk-in office. Meetings in Chennai are arranged in advance.',
    },
  },
  // Only profiles published on Poeage’s own sites. They belong to Poeage Technology,
  // so they are attached to that brand rather than to the group.
  social: [],
}

// The one group entity whose company registration could be confirmed publicly.
export const registeredCompany = {
  legalName: 'Poeage Technology Private Limited',
  brand: 'technology',
  url: 'https://www.poeagetechnology.com/',
  sameAs: [
    'https://www.linkedin.com/in/poeage-technology-private-limited-aa09183a6/',
    'https://x.com/PoeageTech',
    'https://www.youtube.com/@PoeageTechnology',
    'https://www.instagram.com/poeage_technology/',
  ],
  // Set to true only once shareholding documents confirm Poeage Group is the legal
  // parent. While false, no parentOrganization/subOrganization markup is emitted.
  parentRelationshipVerified: false,
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about-group/', label: 'About Group' },
  { to: '/our-companies/', label: 'Our Companies', mega: true },
  { to: '/industries/', label: 'Industries' },
  { to: '/innovation/', label: 'Innovation' },
  { to: '/insights/', label: 'Insights' },
  { to: '/careers/', label: 'Careers' },
]
