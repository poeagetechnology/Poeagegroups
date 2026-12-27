import { Link } from 'react-router'
import Poster from './Poster.jsx'
import { articlePath } from '../data/articles/index.js'
import { brandBySlug } from '../data/brands.js'
import { formatDate } from './ui.jsx'

export default function ArticleCard({ article, heading: H = 'h3', wide = false }) {
  const brand = brandBySlug[article.brands[0]]
  return (
    <article className={`group relative flex h-full flex-col ${wide ? 'gap-8 md:flex-row md:items-center' : ''}`}>
      <div className={`overflow-hidden rounded-2xl ${wide ? 'md:w-1/2' : ''}`} style={{ background: `color-mix(in srgb, ${brand.accent} 12%, #f8fafc)` }}>
        <Poster id={brand.slug} sizes={wide ? '(min-width: 768px) 600px, 90vw' : '(min-width: 768px) 400px, 90vw'} className="transition-transform duration-700 ease-out-soft group-hover:scale-105" />
      </div>
      <div className={wide ? 'md:w-1/2' : 'pt-5'}>
        <p className="text-sm font-medium text-slate-600">{article.category}, <time dateTime={article.published}>{formatDate(article.published)}</time></p>
        <H className={`${wide ? 'heading' : 'sub'} mt-2`}>
          <Link to={articlePath(article)} className="decoration-blue/40 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{article.title}</Link>
        </H>
        <p className="mt-3 text-slate-700">{article.description}</p>
      </div>
    </article>
  )
}
