import { useEffect, useState } from 'react'
import { Github, Star, GitFork } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'your-username'

export default function GitHubActivity() {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [error, setError] = useState(false)
  const ref = useReveal()

  useEffect(() => {
    async function load() {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`).then(x => x.ok ? x.json() : Promise.reject()),
          fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=6`).then(x => x.ok ? x.json() : Promise.reject())
        ])
        setUser(u)
        setRepos(r)
      } catch {
        setError(true)
      }
    }
    load()
  }, [])

  return (
    <section id="github" ref={ref} className="reveal mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-400">GitHub Activity</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Open Source & Development</h2>
      </div>

      {error && (
        <div className="glass mx-auto max-w-xl rounded-2xl p-6 text-center text-sm text-black/60 dark:text-white/60">
          GitHub data is unavailable right now (API limits or username not configured). Set <code>VITE_GITHUB_USERNAME</code> to display live data.
        </div>
      )}

      {user && (
        <>
          <div className="glass mx-auto mb-8 flex max-w-2xl flex-col items-center gap-4 rounded-2xl p-6 sm:flex-row">
            <img src={user.avatar_url} alt={user.login} className="h-20 w-20 rounded-full border-2 border-brand-400" />
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-display text-xl font-bold">{user.name || user.login}</h3>
              <p className="text-sm text-black/60 dark:text-white/60">{user.bio || 'Developer on GitHub'}</p>
              <div className="mt-2 flex justify-center gap-4 text-xs text-black/60 sm:justify-start dark:text-white/60">
                <span>{user.public_repos} repos</span>
                <span>{user.followers} followers</span>
                <span>{user.following} following</span>
              </div>
            </div>
            <a href={user.html_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm text-white hover:bg-brand-500">
              <Github size={16} /> Follow
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map(repo => (
              <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="glass card-3d rounded-2xl p-5">
                <h4 className="font-semibold">{repo.name}</h4>
                <p className="mt-1 line-clamp-2 text-sm text-black/60 dark:text-white/60">{repo.description || 'No description'}</p>
                <div className="mt-3 flex items-center gap-4 text-xs">
                  {repo.language && <span className="text-brand-400">{repo.language}</span>}
                  <span className="inline-flex items-center gap-1"><Star size={12} /> {repo.stargazers_count}</span>
                  <span className="inline-flex items-center gap-1"><GitFork size={12} /> {repo.forks_count}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="glass mt-8 overflow-hidden rounded-2xl p-4">
            <img
              src={`https://ghchart.rshah.org/8f72ff/${USERNAME}`}
              alt="GitHub contribution chart"
              className="w-full"
              loading="lazy"
            />
          </div>
        </>
      )}
    </section>
  )
}