import { NotFoundView } from '../components/RouteError.jsx'

export const handle = { seo: () => ({ path: '/404/', title: 'Page not found | Poeage Group', description: 'The page you asked for does not exist or has moved.', noindex: true }) }
export const Component = NotFoundView
