import { Code2, Cpu, Database, Rocket } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'
import { assetUrl } from '../lib/api'

export default function About() {
  const { profile } = useData()
  const ref = useReveal()

  const name = profile?.name || 'Mohammednur Jemal'
  const initials = name.split(' ').filter(Boolean).map(n => n[0]).join('') || 'MJ'
  const photo = profile?.aboutPhoto ? assetUrl(profile.aboutPhoto) : ''

  const points = [
    { icon: Code2, title: 'Web Applications', text: 'Building responsive, modern web apps with React and Node.js.' },
    { icon: Cpu, title: 'Android Development', text: 'Creating Android applications with Kotlin and Android Studio.' },
    { icon: Database, title: 'Backend & Databases', text: 'Designing REST APIs, authentication flows, and MongoDB schemas.' },
    { icon: Rocket, title: 'Always Learning', text: 'Continuously improving to become an excellent software engineer.' }
  ]

  return (
    <section id="about" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">About Me</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">My Journey & Passion</h2>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-600/30 to-cyan-400/20 blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-800 via-brand-600 to-cyan-500">
                <span className="font-display text-8xl font-bold text-white/90">{initials}</span>
              </div>
            )}
          </div>
        </div>

        <div>
          <p className="text-base leading-relaxed text-black/70 dark:text-white/70">
            I'm <strong className="text-black dark:text-white">{name}</strong>, a developer passionate about using technology to solve real-world problems. I enjoy building complete digital solutions — from beautiful frontends to reliable backends and mobile apps.
          </p>
          <p className="mt-4 text-base leading-relaxed text-black/70 dark:text-white/70">
            My interests span full-stack web development, Android applications, backend architecture and database systems. I'm constantly learning and shipping new projects, with a long-term goal of becoming an excellent software engineer.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map(p => (
              <div key={p.title} className="glass card-3d rounded-2xl p-5">
                <p.icon className="mb-3 text-brand-400" size={22} />
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-black/60 dark:text-white/60">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
