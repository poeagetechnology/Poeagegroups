// Consent-aware analytics. Nothing is requested from Google until the visitor accepts.
// Set VITE_GTM_ID or VITE_GA4_ID, not both, or page views are counted twice.
const GTM = import.meta.env.VITE_GTM_ID
const GA4 = import.meta.env.VITE_GA4_ID
const KEY = 'poeage-consent'
export const analyticsConfigured = Boolean(GTM || GA4)
let started = false

export function getConsent() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

export function setConsent(value) {
  try { localStorage.setItem(KEY, value) } catch { /* private mode: applies to this visit only */ }
  if (value === 'granted') start()
  else if (started) window.location.reload() // drops the already loaded tags
}

function gtag() { window.dataLayer.push(arguments) }

function start() {
  if (started || !analyticsConfigured) return
  started = true
  window.dataLayer = window.dataLayer || []
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  gtag('js', new Date())
  if (GTM) window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  else gtag('config', GA4, { send_page_view: false })
  const s = document.createElement('script')
  s.async = true
  s.src = GTM ? `https://www.googletagmanager.com/gtm.js?id=${GTM}` : `https://www.googletagmanager.com/gtag/js?id=${GA4}`
  document.head.append(s)
  track('page_view', { page_location: window.location.href, page_title: document.title })
}

export function initAnalytics() {
  if (getConsent() === 'granted') start()
}

export function track(event, params = {}) {
  if (!started) return
  if (GTM) window.dataLayer.push({ event, ...params })
  else gtag('event', event, params)
}
