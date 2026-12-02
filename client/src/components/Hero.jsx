import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Facebook } from 'lucide-react'
import { useData } from '../context/DataContext'
import { assetUrl } from '../lib/api'

function Typing({ roles }) {
  const safeRoles = roles?.length ? roles : ['Developer']
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const role = safeRoles[idx % safeRoles.length]
    const t = setTimeout(() => {
      if (!del) {
        setText(role.slice(0, text.length + 1))
        if (text.length + 1 === role.length) setTimeout(() => setDel(true), 1400)
      } else {
        setText(role.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setDel(false)
          setIdx(i => i + 1)
        }
      }
    }, del ? 45 : 80)
    return () => clearTimeout(t)
  }, [text, del, idx, safeRoles])

  return <span className="caret">{text}</span>
}

export default function Hero() {
  const { profile } = useData()
  const name = profile?.name || 'Mohammednur Jemal'
  const initials = name.split(' ').filter(Boolean).map(n => n[0]).join('') || 'MJ'
  const photo = profile?.photo ? assetUrl(profile.photo) : ''
  const cvHref = profile?.cvUrl ? assetUrl(profile.cvUrl) : '#'

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute animate-float font-mono text-[10px] text-brand-400/60"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${6 + (i % 5)}s`
            }}
          >
            {['{ }', '</>', '()', '=>', '&&', '||', '::', '#', '$'][i % 9]}
          </span>
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {profile?.available && (
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </span>
          )}

          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hello, I'm <span className="gradient-text">{name}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-brand-400 sm:text-xl">
            <Typing roles={profile?.roles} />
          </p>

          <p className="mt-3 max-w-xl text-base text-black/70 dark:text-white/70">
            {profile?.tagline} {profile?.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500">
              View My Projects <ArrowRight size={16} />
            </a>
            <a
              href={cvHref}
              download
              onClick={(e) => { if (!profile?.cvUrl) { e.preventDefault(); alert('CV will be uploaded soon.') } }}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-6 py-3 text-sm font-semibold transition hover:border-brand-400 hover:text-brand-400 dark:border-white/15"
            >
              <Download size={16} /> Download My CV
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-black/10 px-6 py-3 text-sm font-semibold transition hover:border-brand-400 hover:text-brand-400 dark:border-white/15">
              <Mail size={16} /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {[
              { icon: Github, url: profile?.github },
              { icon: Linkedin, url: profile?.linkedin },
              { icon: Facebook, url: profile?.facebook },
              { icon: Mail, url: profile?.email ? `mailto:${profile.email}` : '' }
            ].filter(s => s.url).map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-black/10 transition hover:border-brand-400 hover:text-brand-400 dark:border-white/15">
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand-600/40 via-cyan-400/20 to-transparent blur-2xl" />
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-800 via-brand-600 to-cyan-500">
                <span className="font-display text-7xl font-bold text-white/90">{initials}</span>
              </div>
            )}
          </div>
          <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 text-xs">
            <p className="font-semibold">Software Engineer in Progress</p>
            <p className="text-black/60 dark:text-white/60">Building • Learning • Shipping</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}