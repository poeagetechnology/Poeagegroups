// Shared by the browser form and the API so both apply the same rules.
export const BRANDS = ['technology', 'builders', 'nexus', 'hub', 'web-services', 'it-solutions', 'digital-marketing', 'crm']
export const TIMELINES = ['As soon as possible', 'Within three months', 'Later this year or next', 'Only exploring']

// `fields` are shown in addition to name, email, phone and message. `required` must be filled.
export const ENQUIRY_TYPES = {
  general: { label: 'General', fields: ['company', 'subject'], required: [] },
  partnership: { label: 'Partnership', fields: ['company', 'link', 'subject'], required: ['company'] },
  company: { label: 'A Poeage brand', fields: ['brand', 'company'], required: ['brand'] },
  product: { label: 'A product', fields: ['brand', 'subject', 'company'], required: ['subject'] },
  service: { label: 'A service', fields: ['brand', 'subject', 'location', 'timeline', 'company'], required: ['brand'] },
  career: { label: 'Careers', fields: ['subject', 'location', 'link'], required: ['subject'] },
}
const missing = {
  company: 'Enter the name of your organisation.',
  brand: 'Choose a brand from the list.',
  subject: 'Tell us which one, or what it is about.',
}
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max + 1) : '')

export function validateEnquiry(input = {}) {
  const type = Object.hasOwn(ENQUIRY_TYPES, input.type) ? input.type : 'general'
  const { fields, required } = ENQUIRY_TYPES[type]
  const extra = (name, max) => (fields.includes(name) ? clean(input[name], max) : '')
  const value = {
    type,
    name: clean(input.name, 100),
    email: clean(input.email, 200).toLowerCase(),
    phone: clean(input.phone, 20),
    company: extra('company', 150),
    brand: extra('brand', 40),
    subject: extra('subject', 150),
    location: extra('location', 150),
    timeline: extra('timeline', 40),
    link: extra('link', 300),
    message: clean(input.message, 4000),
    consent: ['yes', 'on', true].includes(input.consent),
  }
  const errors = {}
  if (value.name.length < 2) errors.name = 'Enter your name.'
  else if (value.name.length > 100) errors.name = 'Use 100 characters or fewer.'
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>".]{2,}$/.test(value.email) || value.email.length > 200) errors.email = 'Enter an email address in the format name@example.com.'
  if (value.phone && !/^\+?[\d\s()-]{7,20}$/.test(value.phone)) errors.phone = 'Enter a phone number using digits, or leave it empty.'
  if (value.brand && !BRANDS.includes(value.brand)) errors.brand = missing.brand
  for (const k of required) if (!value[k]) errors[k] = missing[k]
  for (const k of ['company', 'subject', 'location']) if (value[k].length > 150) errors[k] = 'Use 150 characters or fewer.'
  if (value.timeline && !TIMELINES.includes(value.timeline)) errors.timeline = 'Choose a timescale from the list.'
  if (value.link && !validLink(value.link)) errors.link = 'Enter a full web address that starts with https://, or leave it empty.'
  if (value.message.length < 10) errors.message = 'Add a sentence or two about what you need.'
  else if (value.message.length > 4000) errors.message = 'Use 4,000 characters or fewer.'
  if (!value.consent) errors.consent = 'Tick the box so that we may use these details to reply.'
  return { value, errors }
}

function validLink(s) {
  try { return s.length <= 300 && ['http:', 'https:'].includes(new URL(s).protocol) } catch { return false }
}
