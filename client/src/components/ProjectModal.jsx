import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, ExternalLink, CheckCircle2 } from 'lucide-react'
import { assetUrl } from '../lib/api'

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={e => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0a0c16] p-6 text-white sm:p-8"
          >
            <button onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
              <X size={18} />
            </button>

            {project.image && (
              <img src={assetUrl(project.image)} alt={project.title} className="mb-5 aspect-video w-full rounded-2xl object-cover" />
            )}

            <span className="rounded-full bg-brand-600/30 px-3 py-1 text-xs text-brand-300">{project.status}</span>
            <h3 className="mt-3 font-display text-2xl font-bold">{project.title}</h3>
            <p className="mt-2 text-sm text-white/70">{project.description}</p>

            <div className="mt-5">
              <h4 className="text-sm font-semibold text-brand-300">Technologies</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {(project.tech || []).map(t => (
                  <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs">{t}</span>
                ))}
              </div>
            </div>

            {(project.features || []).length > 0 && (
              <div className="mt-5">
                <h4 className="text-sm font-semibold text-brand-300">Features</h4>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              {project.github ? (
                <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20">
                  <Github size={16} /> GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2 text-sm opacity-50">
                  <Github size={16} /> GitHub link coming soon
                </span>
              )}
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm hover:bg-brand-500">
                  <ExternalLink size={16} /> Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2 text-sm opacity-50">
                  <ExternalLink size={16} /> Live demo coming soon
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}