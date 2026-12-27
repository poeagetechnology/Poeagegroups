import { Link, isRouteErrorResponse, useRouteError } from 'react-router'
import { brands } from '../data/brands.js'
import { Button } from './ui.jsx'

export function NotFoundView() {
  return (
    <section className="wrap section">
      <h1 className="title max-w-3xl">We cannot find that page</h1>
      <p className="lead mt-6 max-w-xl">The address may have changed when this website was rebuilt. One of these should help.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button to="/">Go to the home page</Button><Button to="/contact/" variant="outline">Contact us</Button></div>
      <h2 className="sub mt-16">Poeage Group brands</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{brands.map((b) => <li key={b.slug}><Link to={b.path} className="link">{b.name}</Link></li>)}</ul>
    </section>
  )
}

export default function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundView />
  return (
    <section className="wrap section">
      <h1 className="title">This page did not load</h1>
      <p className="lead mt-6 max-w-xl">Your connection may have dropped. Reload the page to try again.</p>
      <Button type="button" className="mt-8" onClick={() => window.location.reload()}>Reload</Button>
    </section>
  )
}
