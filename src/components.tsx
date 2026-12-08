import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ExternalLink, FileText, Menu, Moon, Sun, X } from 'lucide-react'
import type { FileLink, Media } from './data'
import { cvs, onlineProfiles, profile } from './data'

// ─── Brand icons (lucide no longer ships them) ───────────────────────────────

export function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
    </svg>
  )
}

// ─── Theme ───────────────────────────────────────────────────────────────────

type Theme = 'light' | 'dark'

function initialTheme(): Theme {
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'light'
}

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      onClick={() => {
        localStorage.setItem('theme', next)
        setTheme(next)
      }}
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}

// ─── Layout ──────────────────────────────────────────────────────────────────

const navItems = [
  { to: '/', label: 'About', end: true },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/honors', label: 'Honors' },
]

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  // Each page renders its own Layout, so the mobile menu closes on navigation by itself.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [pathname, hash])

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/">{profile.name}</Link>
          <button
            type="button"
            className="icon-button menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <nav id="primary-nav" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main" className="container site-main">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <p className="footer-links">
            <a href={`mailto:${profile.email}`}>Email</a>
            {cvs.map((cv) => (
              <a key={cv.label} href={cv.href} target="_blank" rel="noreferrer">{cv.label}</a>
            ))}
            {onlineProfiles.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noreferrer">{p.label}</a>
            ))}
          </p>
        </div>
      </footer>
    </div>
  )
}

// ─── Building blocks ─────────────────────────────────────────────────────────

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {children && <div className="page-lead">{children}</div>}
    </header>
  )
}

export function Section({ id, title, children, note }: { id?: string; title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="section-heading">
        <h2 id={id ? `${id}-title` : undefined}>{title}</h2>
        {note && <p className="section-note">{note}</p>}
      </div>
      {children}
    </section>
  )
}

export function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function FileLinks({ links }: { links: FileLink[] }) {
  return (
    <p className="file-links">
      {links.map((link) => (
        <a key={link.label} className="pill-link" href={link.href} target="_blank" rel="noreferrer">
          {/repo/i.test(link.label) ? <GitHubIcon size={13} /> : /pdf|report|paper/i.test(link.label) ? <FileText size={13} aria-hidden="true" /> : <ExternalLink size={13} aria-hidden="true" />}
          {link.label}
        </a>
      ))}
    </p>
  )
}

export function Gallery({ media, title }: { media: Media[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (open === null) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(null)
      if (event.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % media.length))
      if (event.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + media.length) % media.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, media.length])

  const current = open === null ? null : media[open]

  return (
    <>
      <div className="gallery">
        {media.map((item, index) => (
          <figure key={item.label} className="gallery-item">
            <button type="button" onClick={() => setOpen(index)} aria-label={`Enlarge: ${item.label}`}>
              <img
                src={item.src}
                alt={`${title}: ${item.label}`}
                loading="lazy"
                className={item.fit === 'contain' ? 'is-contained' : undefined}
              />
            </button>
            <figcaption>{item.label}</figcaption>
          </figure>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.label} onClick={() => setOpen(null)}>
          <button type="button" className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">
            <X size={22} />
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={current.src} alt={current.label} />
            <figcaption>
              {current.label}
              {media.length > 1 && <span> · {open! + 1} / {media.length}</span>}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
