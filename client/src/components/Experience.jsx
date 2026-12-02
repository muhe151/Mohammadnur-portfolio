import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'

export default function Experience() {
  const { experience } = useData()
  const ref = useReveal()

  return (
    <section id="experience" ref={ref} className="reveal mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">Experience & Learning</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">My Journey</h2>
      </div>

      <div className="relative border-l border-brand-500/30 pl-8">
        {experience.map((e, i) => (
          <div key={i} className="relative mb-10">
            <span className="absolute -left-[41px] grid h-5 w-5 place-items-center rounded-full border-2 border-brand-400 bg-[rgb(var(--bg))]">
              <span className="h-2 w-2 rounded-full bg-brand-400" />
            </span>
            <p className="text-xs font-semibold text-brand-400">{e.year}</p>
            <h3 className="mt-1 font-display text-lg font-semibold">{e.title}</h3>
            <p className="mt-1 text-sm text-black/60 dark:text-white/60">{e.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}