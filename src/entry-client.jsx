import './styles.css'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes.jsx'
import { initAnalytics } from './lib/analytics.js'

const router = createBrowserRouter(routes)
const root = document.getElementById('root')

function mount() {
  // The page is readable, and may already be scrolled, before React takes over. Without this
  // ScrollRestoration would send the visitor back to the top. The router resets it on the next navigation.
  router.state.preventScrollReset = true
  const app = <RouterProvider router={router} />
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
  initAnalytics()
}

// Wait for the matched page chunk so hydration matches the prerendered HTML.
if (router.state.initialized) mount()
else {
  const stop = router.subscribe((state) => {
    if (!state.initialized) return
    stop()
    mount()
  })
}
