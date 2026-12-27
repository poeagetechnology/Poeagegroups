export const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const serviceId = (name) => `service-${slugify(name)}`
export const short = (brand) => brand.name.replace('Poeage ', '')
