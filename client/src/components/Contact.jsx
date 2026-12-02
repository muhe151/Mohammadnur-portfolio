import { useState } from 'react'
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { api } from '../lib/api'
import { useData } from '../context/DataContext'
import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const { profile } = useData()
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', honeypot: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form.honeypot) return
    setStatus('sending')
    setErrorMsg('')
    try {
      await api.post('/contact', {
        name: form.name, email: form.email, subject: form.subject, message: form.message
      })
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '', honeypot: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err?.response?.data?.message || 'Could not send your message. Please try again.')
    }
  }

  return (
    <section id="contact" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">Contact</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Let's Build Something</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-black/60 dark:text-white/60">
          Have a project, job or collaboration in mind? Send a message — I'll get back to you.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6 sm:p-8">
          <h3 className="font-display text-xl font-semibold">Send a message</h3>
          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <input type="text" name="honeypot" value={form.honeypot} onChange={e => setForm({ ...form, honeypot: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10" />
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10" />
            </div>
            <input required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Subject" className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10" />
            <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Your message" className="w-full resize-none rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10" />

            <button disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500 disabled:opacity-60">
              <Send size={16} /> {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="flex items-center gap-2 text-sm text-emerald-400"><CheckCircle2 size={16} /> Message sent successfully!</p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 text-sm text-red-400"><AlertCircle size={16} /> {errorMsg}</p>
            )}
          </form>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold">Contact details</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600/20 text-brand-400"><Mail size={16} /></span>
                <a href={`mailto:${profile.email}`} className="hover:text-brand-400">{profile.email}</a>
              </li>
              {profile.github && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600/20 text-brand-400"><Github size={16} /></span>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-brand-400">GitHub</a>
                </li>
              )}
              {profile.linkedin && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600/20 text-brand-400"><Linkedin size={16} /></span>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-brand-400">LinkedIn</a>
                </li>
              )}
            </ul>
          </div>
          <div className="glass rounded-3xl p-6 text-sm text-black/60 dark:text-white/60 sm:p-8">
            <p><strong className="text-black dark:text-white">Location:</strong> {profile.location}</p>
            <p className="mt-2"><strong className="text-black dark:text-white">Availability:</strong> {profile.available ? 'Open to opportunities' : 'Currently unavailable'}</p>
          </div>
        </div>
      </div>
    </section>
  )
}