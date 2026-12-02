import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'

const levelWidth = { Beginner: 30, Intermediate: 55, Advanced: 78, Proficient: 92 }
const levelColor = {
  Beginner: 'from-slate-400 to-slate-300',
  Intermediate: 'from-amber-400 to-yellow-300',
  Advanced: 'from-brand-500 to-indigo-400',
  Proficient: 'from-cyan-400 to-emerald-400'
}

export default function Skills() {
  const { skills } = useData()
  const [active, setActive] = useState(0)
  const ref = useReveal()

  return (
    <section id="skills" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">Technical Skills</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">What I Work With</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-black/60 dark:text-white/60">
          Skill levels are honest and updatable via the admin dashboard — no false expert claims.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {skills.map((cat, i) => (
          <button
            key={cat.category}
            onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              active === i
                ? 'border-brand-400 bg-brand-600/20 text-brand-300'
                : 'border-black/10 hover:border-brand-400/50 dark:border-white/10'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills[active]?.items.map(item => (
          <div key={item.name} className="glass card-3d rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="font-medium">{item.name}</span>
              <span className="rounded-full bg-black/5 px-2 py-0.5 text-[11px] dark:bg-white/10">{item.level}</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${levelColor[item.level]}`}
                style={{ width: `${levelWidth[item.level]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}