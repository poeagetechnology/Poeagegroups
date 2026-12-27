import { scrollBehavior } from './motion.js'

// Lets the brand page tools hand their result to the enquiry form further down.
export function sendToForm(message) {
  window.dispatchEvent(new CustomEvent('poeage:prefill', { detail: { message } }))
  document.getElementById('enquiry').scrollIntoView({ behavior: scrollBehavior() })
}
