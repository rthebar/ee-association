import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data/content'
import type { RouteName } from '../hooks/useHashRoute'

interface HeaderProps {
  route: RouteName
}

export function Header({ route }: HeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onNavigate = () => setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('hashchange', onNavigate)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('hashchange', onNavigate)
    }
  }, [open])

  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const main = document.getElementById('main')
    main?.focus()
    main?.scrollIntoView()
  }

  return (
    <header className="bar">
      <a className="skip-link" href="#main" onClick={skipToContent}>Skip to content</a>
      <div className="wrap">
        <a href="#/" className="mark" aria-label="EE Association — Home">
          {/* Replace the monogram with the official logo: <img src="/logo.svg" alt="" /> */}
          <span className="logo-slot" aria-hidden="true">EE</span>
          EE Association
        </a>
        <nav aria-label="Main">
          {navigation.map((item) => {
            const active = (item.to === '#/' && route === 'home') || item.to === `#/${route}`
            return (
              <a key={item.to} href={item.to} aria-current={active ? 'page' : undefined}>
                {item.name}
              </a>
            )
          })}
        </nav>
        <button
          className="menu-btn"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="drawer" aria-label="Mobile">
          {navigation.map((item) => (
            <a key={item.to} href={item.to} onClick={() => setOpen(false)}>
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
