import { useState } from 'react'
import {
  Github, Linkedin, Mail, Facebook, Instagram,
  Send, Youtube, Music2, ArrowUp, Heart,
  MapPin, Sparkles
} from 'lucide-react'
import { useData } from '../context/DataContext'

const socials = [
  { key: 'github',    icon: Github,   label: 'GitHub',    color: '#eaeaea' },
  { key: 'linkedin',  icon: Linkedin, label: 'LinkedIn',  color: '#0a66c2' },
  { key: 'telegram',  icon: Send,     label: 'Telegram',  color: '#229ed9' },
  { key: 'youtube',   icon: Youtube,  label: 'YouTube',   color: '#ff0033' },
  { key: 'tiktok',    icon: Music2,   label: 'TikTok',    color: '#ff0050' },
  { key: 'facebook',  icon: Facebook, label: 'Facebook',  color: '#1877f2' },
  { key: 'instagram', icon: Instagram,label: 'Instagram', color: '#e1306c' }
]

const navGroups = [
  {
    title: 'Navigate',
    links: [
      { href: '#home', label: 'Home' },
      { href: '#about', label: 'About' },
      { href: '#skills', label: 'Skills' },
      { href: '#projects', label: 'Projects' }
    ]
  },
  {
    title: 'Explore',
    links: [
      { href: '#experience', label: 'Experience' },
      { href: '#github', label: 'GitHub' },
      { href: '#certificates', label: 'Certificates' },
      { href: '#services', label: 'Services' }
    ]
  },
  {
    title: 'Connect',
    links: [
      { href: '#contact', label: 'Contact Me' },
      { href: '/admin', label: 'Admin' }
    ]
  }
]

export default function Footer() {
  const { profile } = useData()
  const [showBack, setShowBack] = useState(false)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const activeSocials = socials.filter(s => profile?.[s.key])

  return (
    <footer className="relative mt-24 overflow-hidden">
      {/* gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" />

      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[80%] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6">
        {/* CTA band */}
        <div className="glass mb-14 flex flex-col items-center justify-between gap-6 rounded-3xl p-8 sm:flex-row">
          <div>
            <p className="mb-1 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-400">
              <Sparkles size={14} /> Let's work together
            </p>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Have a project in mind?
            </h3>
            <p className="mt-2 max-w-md text-sm text-black/60 dark:text-white/60">
              I'm available for freelance work, collaborations, and full-time roles.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
          >
            Start a conversation
          </a>
        </div>

        {/* main grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <a href="#home" className="font-display text-3xl font-bold tracking-tight">
              MJ<span className="gradient-text">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/60 dark:text-white/60">
              {profile?.name || 'Mohammednur Jemal'} — Full-Stack Developer & Technology Enthusiast building modern web and Android applications.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-black/50 dark:text-white/50">
              <MapPin size={12} /> {profile?.location || 'Ethiopia'}
            </p>
          </div>

          {/* Nav groups */}
          {navGroups.map(group => (
            <div key={group.title}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-400">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map(l => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-black/70 transition hover:text-brand-400 dark:text-white/70"
                    >
                      <span className="h-px w-0 bg-brand-400 transition-all duration-300 group-hover:w-3" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* social icons */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-black/5 pt-8 dark:border-white/10 sm:flex-row">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-black/50 dark:text-white/50">
              Follow me
            </p>
            <div className="flex flex-wrap gap-2">
              {activeSocials.length === 0 && (
                <p className="text-xs italic text-black/40 dark:text-white/40">
                  Add social links in the admin dashboard.
                </p>
              )}
              {activeSocials.map(s => (
                <a
                  key={s.key}
                  href={profile[s.key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="group relative grid h-11 w-11 place-items-center rounded-xl border border-black/10 transition hover:-translate-y-0.5 hover:border-transparent hover:text-white dark:border-white/10"
                  style={{
                    '--brand': s.color
                  }}
                >
                  <span
                    className="absolute inset-0 rounded-xl opacity-0 transition group-hover:opacity-100"
                    style={{ background: s.color }}
                  />
                  <s.icon size={18} className="relative z-10" />
                </a>
              ))}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="group relative grid h-11 w-11 place-items-center rounded-xl border border-black/10 transition hover:-translate-y-0.5 hover:border-transparent hover:text-white dark:border-white/10"
                >
                  <span className="absolute inset-0 rounded-xl bg-brand-600 opacity-0 transition group-hover:opacity-100" />
                  <Mail size={18} className="relative z-10" />
                </a>
              )}
            </div>
          </div>

          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-xs font-medium transition hover:border-brand-400 hover:text-brand-400 dark:border-white/10"
          >
            Back to top
            <ArrowUp size={14} className="transition group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* bottom row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-black/5 pt-6 text-xs text-black/50 dark:border-white/10 dark:text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile?.name || 'Mohammednur Jemal'}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart size={12} className="text-red-400" /> using React, Tailwind CSS & Node.js
          </p>
        </div>
      </div>
    </footer>
  )
}