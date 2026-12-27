// One page of a list, with the page number forced into range.
export function paginate(list, page, size) {
  const pages = Math.max(1, Math.ceil(list.length / size))
  const current = Math.min(Math.max(Math.trunc(page) || 1, 1), pages)
  return { items: list.slice((current - 1) * size, current * size), current, pages }
}
