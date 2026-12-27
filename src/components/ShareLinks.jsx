import { Link2, Mail } from 'lucide-react'
import { SITE_URL } from '../config/site.js'
import { toast } from '../lib/toast.js'

export default function ShareLinks({ title, path }) {
  const url = SITE_URL + path
  const t = encodeURIComponent(title), u = encodeURIComponent(url)
  const copy = () => navigator.clipboard.writeText(url).then(() => toast('Link copied'), () => toast('Copying was blocked. Use the address bar instead.'))
  const cls = 'inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-base font-medium text-navy ring-1 ring-line transition-colors hover:ring-navy'
  return (
    <div role="group" aria-label="Share this article" className="no-print flex flex-wrap gap-2">
      <button type="button" onClick={copy} className={cls}><Link2 aria-hidden="true" className="size-4" />Copy link</button>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" className={cls}>WhatsApp<span className="sr-only"> (opens a new tab)</span></a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" className={cls}>LinkedIn<span className="sr-only"> (opens a new tab)</span></a>
      <a href={`mailto:?subject=${t}&body=${u}`} className={cls}><Mail aria-hidden="true" className="size-4" />Email</a>
    </div>
  )
}
