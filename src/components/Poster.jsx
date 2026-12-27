// Pre-rendered image of a 3D scene. Doubles as the LCP image and the no-WebGL fallback.
const WIDTHS = [480, 800, 1200]
const set = (id, ext) => WIDTHS.map((w) => `/3d/${id}-${w}.${ext} ${w}w`).join(', ')

export default function Poster({ id, alt = '', sizes = '100vw', priority = false, className = '' }) {
  return (
    <picture>
      <source type="image/avif" srcSet={set(id, 'avif')} sizes={sizes} />
      <img
        src={`/3d/${id}-800.webp`}
        srcSet={set(id, 'webp')}
        sizes={sizes}
        width="1200"
        height="900"
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`h-auto w-full ${className}`}
      />
    </picture>
  )
}
