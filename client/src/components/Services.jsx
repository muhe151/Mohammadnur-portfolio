import * as Icons from 'lucide-react'
import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'

export default function Services() {
  const { services } = useData()
  const ref = useReveal()

  return (
    <section id="services" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">Services</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">How I Can Help</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(s => {
          const Icon = Icons[s.icon] || Icons.Code
          return (
            <div key={s.title} className="glass card-3d rounded-2xl p-6">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-600/20 text-brand-400">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-black/60 dark:text-white/60">{s.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}