import { useEffect, useRef, useState, useCallback } from 'react'
import { api, assetUrl } from '../lib/api'
import {
  LogOut, Plus, Trash2, Save, User, FolderKanban, Award,
  MessageSquare, Upload, Loader2, CheckCircle2, AlertCircle,
  Sparkles, X
} from 'lucide-react'

const emptyProject = () => ({
  _key: crypto.randomUUID(), _id: '',
  title: '', category: 'Web Development', description: '',
  tech: '', features: '', status: 'In Progress',
  image: '', github: '', live: ''
})

const emptyCertificate = () => ({
  _key: crypto.randomUUID(), _id: '',
  title: '', issuer: '', date: '', link: '', image: ''
})

const emptyCategory = () => ({
  _key: crypto.randomUUID(), _id: '',
  category: 'New Category',
  items: []
})

function toast(set, msg, kind = 'success') {
  set({ msg, kind })
  setTimeout(() => set(null), 3500)
}

const profileFields = [
  ['name', 'Full name'], ['email', 'Email address'], ['location', 'Location'],
  ['website', 'Website URL'], ['github', 'GitHub URL'], ['linkedin', 'LinkedIn URL'],
  ['twitter', 'Twitter / X URL'], ['facebook', 'Facebook URL'], ['instagram', 'Instagram URL'],
  ['telegram', 'Telegram URL'], ['youtube', 'YouTube URL'], ['tiktok', 'TikTok URL'],
  ['whatsapp', 'WhatsApp URL'], ['discord', 'Discord URL'], ['snapchat', 'Snapchat URL'],
  ['reddit', 'Reddit URL'], ['threads', 'Threads URL'], ['medium', 'Medium URL'],
  ['devto', 'Dev.to URL'], ['stackoverflow', 'Stack Overflow URL'],
  ['behance', 'Behance URL'], ['dribbble', 'Dribbble URL'],
  ['pinterest', 'Pinterest URL'], ['twitch', 'Twitch URL'], ['mastodon', 'Mastodon URL']
]

function FileUpload({ endpoint, accept, onUploaded, label, currentUrl, preview = 'image' }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const handle = async (file) => {
    if (!file) return
    setBusy(true); setErr('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const { data } = await api.post(`/uploads/${endpoint}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onUploaded(data.url)
    } catch (e) {
      setErr(e?.response?.data?.message || 'Upload failed')
    } finally { setBusy(false) }
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium">{label}</p>
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); handle(e.dataTransfer.files[0]) }}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 px-4 py-6 text-sm text-black/50 hover:border-brand-400 hover:text-brand-400 dark:border-white/20 dark:text-white/50"
          >
            {busy ? <Loader2 className="animate-spin" size={16} /> : <Upload size={16} />}
            <span>{busy ? 'Uploading…' : 'Click or drop a file'}</span>
          </div>
          <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(e) => handle(e.target.files?.[0])} />
          {currentUrl && <p className="mt-1 truncate text-xs text-black/50 dark:text-white/50">Current: {currentUrl}</p>}
          {err && <p className="mt-1 text-xs text-red-400">{err}</p>}
        </div>
        {currentUrl && preview === 'image' && (
          <img src={assetUrl(currentUrl)} alt="preview" className="h-20 w-20 rounded-lg object-cover" />
        )}
        {currentUrl && preview === 'pdf' && (
          <a href={assetUrl(currentUrl)} target="_blank" rel="noreferrer" className="rounded-lg bg-brand-600/20 px-3 py-2 text-xs text-brand-300">View PDF</a>
        )}
      </div>
    </div>
  )
}

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem('admin_token'))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [tab, setTab] = useState('profile')
  const [note, setNote] = useState(null)

  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [certificates, setCertificates] = useState([])
  const [messages, setMessages] = useState([])
  const [skillCats, setSkillCats] = useState([])

  const login = async (e) => {
    e.preventDefault(); setErr('')
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('admin_token', data.token)
      setToken(data.token)
    } catch (e) { setErr(e?.response?.data?.message || 'Login failed') }
  }

  const logout = () => { localStorage.removeItem('admin_token'); setToken(null) }

  const refreshAll = useCallback(async () => {
    try {
      const [p, pr, c, m, s] = await Promise.all([
        api.get('/profile').then(r => r.data).catch(() => null),
        api.get('/projects').then(r => r.data).catch(() => []),
        api.get('/certificates').then(r => r.data).catch(() => []),
        api.get('/messages').then(r => r.data).catch(() => []),
        api.get('/skills').then(r => r.data).catch(() => [])
      ])
      if (p) setProfile(p)
      setProjects((pr || []).map(x => ({ ...x, _key: x._id })))
      setCertificates((c || []).map(x => ({ ...x, _key: x._id })))
      setMessages(m || [])
      setSkillCats((s || []).map(x => ({ ...x, _key: x._id })))
    } catch (e) {
      console.error('refreshAll failed', e)
    }
  }, [])

  useEffect(() => { if (token) refreshAll() }, [token, refreshAll])

  // --------- PROFILE ---------
  const saveProfile = async () => {
    try {
      // strip Mongo internals so we send only whitelisted fields
      const body = {}
      for (const [key] of profileFields) body[key] = profile?.[key] || ''
      body.tagline = profile?.tagline || ''
      body.intro = profile?.intro || ''
      body.roles = Array.isArray(profile?.roles) ? profile.roles : []
      body.available = !!profile?.available
      body.photo = profile?.photo || ''
      body.aboutPhoto = profile?.aboutPhoto || ''
      body.cvUrl = profile?.cvUrl || ''
      await api.put('/profile', body)
      toast(setNote, 'Profile saved')
      await refreshAll()
    } catch (e) {
      toast(setNote, e?.response?.data?.message || 'Save failed', 'error')
    }
  }

  // --------- PROJECTS ---------
  const editProject = (idx, patch) => {
    const arr = [...projects]; arr[idx] = { ...arr[idx], ...patch }; setProjects(arr)
  }
  const saveProject = async (p) => {
    try {
      const body = {
        title: p.title || '',
        category: p.category || 'Web Development',
        description: p.description || '',
        status: p.status || 'In Progress',
        image: p.image || '',
        github: p.github || '',
        live: p.live || '',
        tech: typeof p.tech === 'string'
          ? p.tech.split(',').map(s => s.trim()).filter(Boolean)
          : p.tech || [],
        features: typeof p.features === 'string'
          ? p.features.split('\n').map(s => s.trim()).filter(Boolean)
          : p.features || []
      }
      if (p._id) await api.put(`/projects/${p._id}`, body)
      else await api.post('/projects', body)
      toast(setNote, 'Project saved')
      await refreshAll()
    } catch (e) {
      toast(setNote, e?.response?.data?.message || 'Save failed', 'error')
    }
  }
  const deleteProject = async (p) => {
    if (!confirm('Delete this project?')) return
    try {
      if (p._id) await api.delete(`/projects/${p._id}`)
      setProjects(projects.filter(x => x._key !== p._key))
      toast(setNote, 'Project deleted')
      await refreshAll()
    } catch { toast(setNote, 'Delete failed', 'error') }
  }

  // --------- SKILLS ---------
  const addSkillCategory = () => setSkillCats([emptyCategory(), ...skillCats])

  const saveSkillCategory = async (cat) => {
    try {
      const body = {
        category: cat.category || 'Untitled',
        items: (cat.items || [])
          .filter(it => it.name && it.name.trim())
          .map(it => ({ name: it.name.trim(), level: it.level || 'Intermediate' }))
      }
      if (cat._id) await api.put(`/skills/${cat._id}`, body)
      else await api.post('/skills', body)
      toast(setNote, 'Skills saved')
      await refreshAll()
    } catch (e) {
      toast(setNote, e?.response?.data?.message || 'Save failed', 'error')
    }
  }
  const deleteSkillCategory = async (cat) => {
    if (!confirm(`Delete "${cat.category}"?`)) return
    try {
      if (cat._id) await api.delete(`/skills/${cat._id}`)
      setSkillCats(skillCats.filter(x => x._key !== cat._key))
      toast(setNote, 'Category deleted')
      await refreshAll()
    } catch { toast(setNote, 'Delete failed', 'error') }
  }

  // --------- CERTIFICATES ---------
  const addCertificate = () => setCertificates([emptyCertificate(), ...certificates])

  const saveCertificate = async (c) => {
    try {
      const body = {
        title: c.title || '',
        issuer: c.issuer || '',
        date: c.date || '',
        link: c.link || '',
        image: c.image || ''
      }
      if (c._id) await api.put(`/certificates/${c._id}`, body)
      else await api.post('/certificates', body)
      toast(setNote, 'Certificate saved')
      await refreshAll()
    } catch (e) {
      toast(setNote, e?.response?.data?.message || 'Save failed', 'error')
    }
  }
  const deleteCertificate = async (c) => {
    if (!confirm('Delete this certificate?')) return
    try {
      if (c._id) await api.delete(`/certificates/${c._id}`)
      setCertificates(certificates.filter(x => x._key !== c._key))
      toast(setNote, 'Certificate deleted')
      await refreshAll()
    } catch { toast(setNote, 'Delete failed', 'error') }
  }

  if (!token) {
    return (
      <div className="grid min-h-screen place-items-center px-4">
        <form onSubmit={login} className="glass w-full max-w-sm rounded-3xl p-8">
          <h1 className="font-display text-2xl font-bold">Admin Login</h1>
          <p className="mt-1 text-xs text-black/60 dark:text-white/60">Sign in to manage your portfolio.</p>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" required className="mt-5 w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10" />
          <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required className="mt-3 w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10" />
          {err && <p className="mt-3 text-xs text-red-400">{err}</p>}
          <button className="mt-4 w-full rounded-full bg-brand-600 py-3 text-sm font-semibold text-white hover:bg-brand-500">Sign In</button>
        </form>
      </div>
    )
  }

  const tabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'projects', label: 'Projects', icon: FolderKanban },
    { key: 'skills', label: 'Skills', icon: Sparkles },
    { key: 'certificates', label: 'Certificates', icon: Award },
    { key: 'messages', label: 'Messages', icon: MessageSquare }
  ]

  return (
    <div className="min-h-screen">
      {note && (
        <div className={`fixed right-4 top-4 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm shadow-lg ${note.kind === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
          {note.kind === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          {note.msg}
        </div>
      )}

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-8">
        <aside className="hidden w-56 shrink-0 md:block">
          <div className="glass sticky top-24 rounded-2xl p-4">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-black/40 dark:text-white/40">Manage</p>
            <nav className="space-y-1">
              {tabs.map(t => (
                <button key={t.key} onClick={() => setTab(t.key)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${tab === t.key ? 'bg-brand-600 text-white' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}>
                  <t.icon size={16} /> {t.label}
                </button>
              ))}
            </nav>
            <button onClick={logout} className="mt-6 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-400/10">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </aside>

        <div className="w-full min-w-0">
          <div className="mb-4 flex gap-2 overflow-x-auto md:hidden">
            {tabs.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm ${tab === t.key ? 'bg-brand-600 text-white' : 'border border-black/10 dark:border-white/10'}`}>
                {t.label}
              </button>
            ))}
            <button onClick={logout} className="rounded-full border border-red-400/40 px-3 py-1.5 text-sm text-red-400">Logout</button>
          </div>

          {/* PROFILE */}
          {tab === 'profile' && profile && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold">Profile</h2>

              <div className="glass rounded-2xl p-6">
                <h3 className="mb-4 font-semibold">First image — Hero section</h3>
                <FileUpload endpoint="profile" accept="image/*" label="Upload profile image"
                  preview="image" currentUrl={profile.photo}
                  onUploaded={url => setProfile({ ...profile, photo: url })} />
                {profile.photo && (
                  <button onClick={() => setProfile({ ...profile, photo: '' })}
                    className="mt-2 inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-400">
                    <X size={12} /> Remove photo
                  </button>
                )}
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="mb-4 font-semibold">Second image — About section</h3>
                <FileUpload endpoint="about-photo" accept="image/*" label="Upload About image"
                  preview="image" currentUrl={profile.aboutPhoto}
                  onUploaded={url => setProfile({ ...profile, aboutPhoto: url })} />
                {profile.aboutPhoto && (
                  <button onClick={() => setProfile({ ...profile, aboutPhoto: '' })}
                    className="mt-2 inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-400">
                    <X size={12} /> Remove About image
                  </button>
                )}
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="mb-4 font-semibold">CV / Resume (PDF)</h3>
                <FileUpload endpoint="cv" accept="application/pdf" label="Upload CV file"
                  preview="pdf" currentUrl={profile.cvUrl}
                  onUploaded={url => setProfile({ ...profile, cvUrl: url })} />
                {profile.cvUrl && (
                  <button onClick={() => setProfile({ ...profile, cvUrl: '' })}
                    className="mt-2 inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-400">
                    <X size={12} /> Remove CV
                  </button>
                )}
              </div>

              <div className="glass space-y-4 rounded-2xl p-6">
                <h3 className="font-semibold">Basic Info</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {profileFields.map(([key, label]) => (
                    <div key={key}>
                      <label className="mb-1 flex items-center justify-between text-xs opacity-60">
                        <span>{label}</span>
                        {profile[key] && (
                          <button type="button" onClick={() => setProfile({ ...profile, [key]: '' })}
                            className="text-red-400 hover:underline">Clear</button>
                        )}
                      </label>
                      <input value={profile[key] || ''}
                        onChange={e => setProfile({ ...profile, [key]: e.target.value })}
                        className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="mb-1 block text-xs opacity-60">Tagline</label>
                  <input value={profile.tagline || ''} onChange={e => setProfile({ ...profile, tagline: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                </div>
                <div>
                  <label className="mb-1 block text-xs opacity-60">Short intro</label>
                  <textarea rows={3} value={profile.intro || ''} onChange={e => setProfile({ ...profile, intro: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                </div>
                <div>
                  <label className="mb-1 block text-xs opacity-60">Roles (comma separated)</label>
                  <input value={Array.isArray(profile.roles) ? profile.roles.join(', ') : (profile.roles || '')}
                    onChange={e => setProfile({ ...profile, roles: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={!!profile.available} onChange={e => setProfile({ ...profile, available: e.target.checked })} />
                  Available for opportunities
                </label>
                <button onClick={saveProfile} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-500">
                  <Save size={15} /> Save Profile
                </button>
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {tab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold">Projects</h2>
                <button onClick={() => setProjects([emptyProject(), ...projects])}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm text-white">
                  <Plus size={15} /> New Project
                </button>
              </div>

              {projects.map((p, idx) => (
                <div key={p._key} className="glass rounded-2xl p-6">
                  <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
                    <div className="grid gap-3">
                      <div>
                        <label className="mb-1 block text-xs opacity-60">Title</label>
                        <input value={p.title || ''} onChange={e => editProject(idx, { title: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-xs opacity-60">Category</label>
                          <select value={p.category || 'Web Development'} onChange={e => editProject(idx, { category: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10">
                            <option>Web Development</option>
                            <option>Backend</option>
                            <option>Android Applications</option>
                            <option>Other Projects</option>
                          </select>
                        </div>
                        <div>
                          <label className="mb-1 block text-xs opacity-60">Status</label>
                          <input value={p.status || ''} onChange={e => editProject(idx, { status: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs opacity-60">Description</label>
                        <textarea rows={2} value={p.description || ''} onChange={e => editProject(idx, { description: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs opacity-60">Technologies (comma separated)</label>
                        <input value={Array.isArray(p.tech) ? p.tech.join(', ') : (p.tech || '')} onChange={e => editProject(idx, { tech: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs opacity-60">Features (one per line)</label>
                        <textarea rows={3} value={Array.isArray(p.features) ? p.features.join('\n') : (p.features || '')} onChange={e => editProject(idx, { features: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-xs opacity-60">GitHub URL</label>
                          <input value={p.github || ''} onChange={e => editProject(idx, { github: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs opacity-60">Live URL</label>
                          <input value={p.live || ''} onChange={e => editProject(idx, { live: e.target.value })} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <FileUpload endpoint="project" accept="image/*" label="Screenshot"
                        preview="image" currentUrl={p.image}
                        onUploaded={url => editProject(idx, { image: url })} />
                      {p.image && (
                        <button onClick={() => editProject(idx, { image: '' })}
                          className="mt-2 inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-400">
                          <X size={12} /> Remove image
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <button onClick={() => deleteProject(p)} className="grid h-8 w-8 place-items-center rounded-full border border-red-400/40 text-red-400"><Trash2 size={14} /></button>
                    <button onClick={() => saveProject(p)} className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-4 py-1.5 text-xs text-white"><Save size={13} /> Save</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SKILLS */}
          {tab === 'skills' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold">Skills</h2>
                <button onClick={addSkillCategory} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm text-white">
                  <Plus size={15} /> New Category
                </button>
              </div>

              {skillCats.map((cat, ci) => (
                <div key={cat._key} className="glass rounded-2xl p-6">
                  <div className="mb-3">
                    <label className="mb-1 block text-xs opacity-60">Category name</label>
                    <input value={cat.category || ''} onChange={e => { const arr = [...skillCats]; arr[ci] = { ...cat, category: e.target.value }; setSkillCats(arr) }} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                  </div>

                  <div className="space-y-2">
                    {(cat.items || []).map((it, ii) => (
                      <div key={ii} className="flex gap-2">
                        <input value={it.name || ''} onChange={e => { const arr = [...skillCats]; const items = [...arr[ci].items]; items[ii] = { ...it, name: e.target.value }; arr[ci] = { ...cat, items }; setSkillCats(arr) }} placeholder="Skill" className="flex-1 rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                        <select value={it.level || 'Intermediate'} onChange={e => { const arr = [...skillCats]; const items = [...arr[ci].items]; items[ii] = { ...it, level: e.target.value }; arr[ci] = { ...cat, items }; setSkillCats(arr) }} className="rounded-lg border border-black/10 bg-transparent px-2 py-2 text-sm dark:border-white/10">
                          <option>Beginner</option>
                          <option>Intermediate</option>
                          <option>Advanced</option>
                          <option>Proficient</option>
                        </select>
                        <button onClick={() => { const arr = [...skillCats]; arr[ci] = { ...cat, items: arr[ci].items.filter((_, k) => k !== ii) }; setSkillCats(arr) }} className="grid h-8 w-8 place-items-center rounded-full border border-red-400/40 text-red-400"><Trash2 size={13} /></button>
                      </div>
                    ))}
                    <button onClick={() => { const arr = [...skillCats]; arr[ci] = { ...cat, items: [...(cat.items || []), { name: '', level: 'Intermediate' }] }; setSkillCats(arr) }} className="text-xs text-brand-400 hover:underline">+ Add skill</button>
                  </div>

                  <div className="mt-3 flex justify-end gap-2">
                    <button onClick={() => deleteSkillCategory(cat)} className="grid h-8 w-8 place-items-center rounded-full border border-red-400/40 text-red-400"><Trash2 size={14} /></button>
                    <button onClick={() => saveSkillCategory(cat)} className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-4 py-1.5 text-xs text-white"><Save size={13} /> Save</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CERTIFICATES */}
          {tab === 'certificates' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold">Certificates</h2>
                <button onClick={addCertificate} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm text-white">
                  <Plus size={15} /> New Certificate
                </button>
              </div>

              {certificates.map((c, idx) => {
                const isPdf = c.image?.toLowerCase().endsWith('.pdf')
                return (
                  <div key={c._key} className="glass rounded-2xl p-6">
                    <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
                      <div className="grid gap-3">
                        <div>
                          <label className="mb-1 block text-xs opacity-60">Title</label>
                          <input value={c.title || ''} onChange={e => { const arr = [...certificates]; arr[idx] = { ...c, title: e.target.value }; setCertificates(arr) }} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="mb-1 block text-xs opacity-60">Issuer</label>
                            <input value={c.issuer || ''} onChange={e => { const arr = [...certificates]; arr[idx] = { ...c, issuer: e.target.value }; setCertificates(arr) }} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs opacity-60">Date</label>
                            <input value={c.date || ''} onChange={e => { const arr = [...certificates]; arr[idx] = { ...c, date: e.target.value }; setCertificates(arr) }} placeholder="e.g. 2025" className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                          </div>
                        </div>
                        <div>
                          <label className="mb-1 block text-xs opacity-60">Verification link</label>
                          <input value={c.link || ''} onChange={e => { const arr = [...certificates]; arr[idx] = { ...c, link: e.target.value }; setCertificates(arr) }} className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/10" />
                        </div>
                      </div>
                      <div>
                        <FileUpload endpoint="certificate" accept="image/*,application/pdf"
                          label="Certificate file" preview={isPdf ? 'pdf' : 'image'}
                          currentUrl={c.image}
                          onUploaded={url => { const arr = [...certificates]; arr[idx] = { ...c, image: url }; setCertificates(arr) }} />
                        {c.image && (
                          <button onClick={() => { const arr = [...certificates]; arr[idx] = { ...c, image: '' }; setCertificates(arr) }}
                            className="mt-2 inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-400">
                            <X size={12} /> Remove file
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex justify-end gap-2">
                      <button onClick={() => deleteCertificate(c)} className="grid h-8 w-8 place-items-center rounded-full border border-red-400/40 text-red-400"><Trash2 size={14} /></button>
                      <button onClick={() => saveCertificate(c)} className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-4 py-1.5 text-xs text-white"><Save size={13} /> Save</button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* MESSAGES */}
          {tab === 'messages' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Messages</h2>
              {messages.length === 0 && <p className="text-sm text-black/50 dark:text-white/50">No messages yet.</p>}
              {messages.map(m => (
                <div key={m._id} className="glass rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{m.name}</p>
                      <a href={`mailto:${m.email}`} className="text-xs text-brand-400 hover:underline">{m.email}</a>
                    </div>
                    <span className="text-xs opacity-60">{new Date(m.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="mt-3 font-medium">{m.subject}</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-black/60 dark:text-white/60">{m.message}</p>
                  <button onClick={() => api.delete(`/messages/${m._id}`).then(refreshAll)}
                    className="mt-3 inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1.5 text-xs text-red-400">
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
