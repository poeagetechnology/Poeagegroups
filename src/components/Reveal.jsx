import { useEffect, useRef } from 'react'
import { inView } from 'framer-motion/dom'
import { animate } from 'framer-motion/dom/mini'

// Content is fully visible in the HTML. Only elements still below the fold after
// hydration are hidden and animated in, so crawlers and no-JS visitors see it all.
export default function Reveal({ as: Tag = 'div', delay = 0, className, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < innerHeight) return
    el.style.opacity = '0'
    return inView(el, () => {
      animate(el, { opacity: [0, 1], transform: ['translateY(24px)', 'none'] }, { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] })
    }, { margin: '0px 0px -8% 0px' })
  }, [delay])
  return <Tag ref={ref} className={className}>{children}</Tag>
}
