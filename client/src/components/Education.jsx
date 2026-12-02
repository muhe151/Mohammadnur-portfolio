import { useEffect, useState } from 'react'
import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'
import { assetUrl } from '../lib/api'
import {
  Award, GraduationCap, X, ChevronLeft, ChevronRight,
  Download, ExternalLink, FileText, Maximize2
} from 'lucide-react'

function isPdf(url = '') {
  return url.toLowerCase().endsWith('.pdf')
}

function CertificateModal({ certificates, index, onClose, onIndex }) {
  const cert = certificates[index]
  if (!cert) return null

  const total = certificates.length
  const hasPrev = index > 0
  const hasNext = index < total - 1

  const file = cert.image ? assetUrl(cert.image) : ''
  const pdf = isPdf(cert.image)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onIndex(index - 1)
      if (e.key === 'ArrowRight' && hasNext) onIndex(index + 1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, hasPrev, hasNext, onClose, onIndex])

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      {/* top bar */}
      <div
        className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold sm:text-lg">
            {cert.title || 'Certificate'}
          </p>
          <p className="truncate text-xs text-white/60">
            {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
            {total > 1 && ` · ${index + 1} / ${total}`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {file && (
            <a
              href={file}
              download
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Download"
              title="Download"
            >
              <Download size={16} />
            </a>
          )}
          {file && (
            <a
              href={file}
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Open in new tab"
              title="Open in new tab"
            >
              <ExternalLink size={16} />
            </a>
          )}
          {cert.link && (
            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-brand-600 px-3 py-1.5 text-xs font-medium hover:bg-brand-500 sm:inline-block"
            >
              Verify
            </a>
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* content */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {hasPrev && (
          <button
            onClick={() => onIndex(index - 1)}
            aria-label="Previous certificate"
            className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:left-4"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        {file ? (
          pdf ? (
            <iframe
              title={cert.title || 'Certificate PDF'}
              src={file}
              className="h-full w-full max-w-5xl rounded-2xl bg-white shadow-2xl"
            />
          ) : (
            <img
              src={file}
              alt={cert.title || 'Certificate'}
              className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
            />
          )
        ) : (
          <div className="grid h-64 w-64 place-items-center rounded-2xl bg-white/5 text-white/40">
            <Award size={64} />
          </div>
        )}

        {hasNext && (
          <button
            onClick={() => onIndex(index + 1)}
            aria-label="Next certificate"
            className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:right-4"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {/* verify footer link (mobile) */}
      {cert.link && (
        <div className="border-t border-white/10 px-4 py-3 text-center sm:hidden">
          <a
            href={cert.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-xs font-medium text-white"
          >
            <ExternalLink size={13} /> Verify certificate
          </a>
        </div>
      )}
    </div>
  )
}

export default function Education() {
  const { certificates } = useData()
  const ref = useReveal()
  const [openIndex, setOpenIndex] = useState(null)

  const items = certificates || []

  return (
    <section id="certificates" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">
          Education & Certificates
        </p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Learning & Achievements</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-black/60 dark:text-white/60">
          Click any certificate to view it full screen. Use arrow keys to browse.
        </p>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <GraduationCap className="mb-3 text-brand-400" size={26} />
          <h3 className="font-display text-lg font-semibold">Education</h3>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">
            Degrees, courses and academic achievements — managed from the admin dashboard.
          </p>
        </div>
        <div className="glass rounded-2xl p-6">
          <Award className="mb-3 text-brand-400" size={26} />
          <h3 className="font-display text-lg font-semibold">Workshops & Achievements</h3>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">
            Certifications, workshops, competitions and recognitions.
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-center text-sm text-black/50 dark:text-white/50">
          No certificates yet — add them from the admin dashboard.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => {
            const hasImage = !!c.image
            const pdf = isPdf(c.image)
            return (
              <button
                key={c._id || i}
                onClick={() => hasImage && setOpenIndex(i)}
                disabled={!hasImage}
                className={`glass card-3d group relative overflow-hidden rounded-2xl p-5 text-left transition ${
                  hasImage ? 'cursor-pointer hover:ring-2 hover:ring-brand-400/60' : 'cursor-default'
                }`}
                aria-label={hasImage ? `Open certificate: ${c.title}` : 'Certificate has no file'}
              >
                {/* thumbnail */}
                {hasImage ? (
                  pdf ? (
                    <div className="mb-3 flex h-32 w-full items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                      <FileText size={30} />
                      <span className="ml-2 text-sm font-medium">PDF Certificate</span>
                    </div>
                  ) : (
                    <div className="relative mb-3 h-32 w-full overflow-hidden rounded-xl">
                      <img
                        src={assetUrl(c.image)}
                        alt={c.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />
                      <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white backdrop-blur">
                          <Maximize2 size={12} /> Click to view
                        </span>
                      </span>
                    </div>
                  )
                ) : (
                  <div className="mb-3 grid h-32 w-full place-items-center rounded-xl bg-brand-600/10 text-brand-400">
                    <Award size={28} />
                  </div>
                )}

                <h4 className="font-semibold">{c.title || 'Untitled certificate'}</h4>
                <p className="text-sm text-black/60 dark:text-white/60">
                  {[c.issuer, c.date].filter(Boolean).join(' · ')}
                </p>

                {hasImage && (
                  <p className="mt-2 inline-flex items-center gap-1 text-xs text-brand-400">
                    <Maximize2 size={11} /> Click to open full screen
                  </p>
                )}
                {!hasImage && c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-xs text-brand-400 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Verify certificate →
                  </a>
                )}
              </button>
            )
          })}
        </div>
      )}

      {openIndex !== null && (
        <CertificateModal
          certificates={items}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  )
}