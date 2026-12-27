import { useEffect, useRef, useState } from 'react'

// Index of the child nearest the middle of the screen. Drives sticky stories and
// in-page navigation without touching how the page scrolls.
export function useActiveStep(selector = '[data-step]', margin = '-45% 0px -50% 0px') {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const steps = [...ref.current.querySelectorAll(selector)]
    const io = new IntersectionObserver((entries) => {
      const hit = entries.find((e) => e.isIntersecting)
      if (hit) setActive(steps.indexOf(hit.target))
    }, { rootMargin: margin })
    steps.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [selector, margin])
  return [ref, active]
}
