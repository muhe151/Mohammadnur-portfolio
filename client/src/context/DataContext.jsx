import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { api } from '../lib/api'
import { fallbackData } from '../data/portfolio'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [data, setData] = useState(fallbackData)
  const [loaded, setLoaded] = useState(false)

  const reload = useCallback(async () => {
    try {
      const [profile, projects, skills, certificates] = await Promise.all([
        api.get('/profile').then(r => r.data).catch(() => null),
        api.get('/projects').then(r => r.data).catch(() => []),
        api.get('/skills').then(r => r.data).catch(() => []),
        api.get('/certificates').then(r => r.data).catch(() => [])
      ])
      setData(prev => ({
        ...prev,
        profile: (profile && Object.keys(profile).length)
          ? { ...prev.profile, ...profile }
          : prev.profile,
        projects: Array.isArray(projects) && projects.length ? projects : prev.projects,
        skills: Array.isArray(skills) && skills.length ? skills : prev.skills,
        certificates: Array.isArray(certificates) && certificates.length ? certificates : prev.certificates
      }))
    } catch {
      // backend offline — keep fallback
    } finally {
      setLoaded(true)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  return (
    <DataContext.Provider value={{ ...data, loaded, reload }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)