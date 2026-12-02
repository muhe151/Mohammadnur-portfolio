import { useMemo, useState } from 'react'
import { Search, ExternalLink, Github, Eye } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'
import { assetUrl } from '../lib/api'
import ProjectModal from './ProjectModal'

const filters = ['All Projects', 'Web Development', 'Backend', 'Android Applications', 'Other Projects']

export default function Projects() {
  const { projects } = useData()
  const [filter, setFilter] = useState('All Projects')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(null)
  const ref = useReveal()

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const matchFilter = filter === 'All Projects' || p.category === filter
      const haystack = (p.title + ' ' + p.description + ' ' + (p.tech || []).join(' ')).toLowerCase()
      return matchFilter && haystack.includes(query.toLowerCase())
    })
  }, [projects, filter, query])

  return (
    <section id="projects" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-10 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">Featured Projects</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Things I've Built</h2>
      </div>

      <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 text-xs transition sm:text-sm ${
                filter === f
                  ? 'border-brand-400 bg-brand-600/20 text-brand-300'
                  : 'border-black/10 hover:border-brand-400/50 dark:border-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-full border border-black/10 bg-transparent py-2 pl-9 pr-4 text-sm outline-none focus:border-brand-400 dark:border-white/10"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map(p => (
          <article key={p._id} className="glass card-3d group flex flex-col overflow-hidden rounded-2xl">
            <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-brand-800 via-brand-600 to-cyan-500">
              {p.image ? (
                <img src={assetUrl(p.image)} alt={p.title} className="h-full w-full object-cover transition group-hover:scale-105" loading="lazy" />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-display text-2xl font-bold text-white/80">{p.title}</span>
                </div>
              )}
              <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
                {p.status}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-black/60 dark:text-white/60">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(p.tech || []).slice(0, 5).map(t => (
                  <span key={t} className="rounded-full bg-brand-600/10 px-2 py-0.5 text-[11px] text-brand-400">{t}</span>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-2 pt-4">
                <button
                  onClick={() => setOpen(p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-500"
                >
                  <Eye size={13} /> Details
                </button>
                {p.github ? (
                  <a href={p.github} target="_blank" rel="noreferrer" className="grid h-8 w-8 place-items-center rounded-full border border-black/10 hover:border-brand-400 dark:border-white/10">
                    <Github size={14} />
                  </a>
                ) : (
                  <span title="GitHub link coming soon" className="grid h-8 w-8 place-items-center rounded-full border border-dashed border-black/10 opacity-40 dark:border-white/10">
                    <Github size={14} />
                  </span>
                )}
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noreferrer" className="grid h-8 w-8 place-items-center rounded-full border border-black/10 hover:border-brand-400 dark:border-white/10">
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span title="Live demo coming soon" className="grid h-8 w-8 place-items-center rounded-full border border-dashed border-black/10 opacity-40 dark:border-white/10">
                    <ExternalLink size={14} />
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-black/50 dark:text-white/50">No projects match your search.</p>
      )}

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  )
}