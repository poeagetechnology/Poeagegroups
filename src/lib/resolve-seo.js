// Works for both static-router matches and useMatches() results.
export function resolveSeo(matches, loaderData) {
  const last = matches.at(-1)
  const handle = last.route?.handle ?? last.handle
  const data = loaderData?.[last.route?.id] ?? last.loaderData ?? last.data
  return handle?.seo({ params: last.params, data, pathname: last.pathname })
}
