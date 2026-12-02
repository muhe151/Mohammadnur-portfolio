import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#github', label: 'GitHub' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const y = window.scrollY + 120
      for (const l of links) {
        const el = document.querySelector(l.href)
        if (el && el.offsetTop <= y) setActive(l.href)
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-all ${
        scrolled ? 'glass shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          MJ<span className="gradient-text">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-full px-3 py-1.5 text-sm transition ${
                  active === l.href
                    ? 'text-brand-400'
                    : 'text-black/70 hover:text-brand-400 dark:text-white/70 dark:hover:text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 dark:border-white/10"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            aria-label="Menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 lg:hidden dark:border-white/10"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-4 mb-4 rounded-2xl p-4 lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}