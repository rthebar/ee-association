import { useEffect, useState } from 'react'

export type RouteName = 'home' | 'events' | 'about' | 'manifesto' | 'placements' | 'not-found'

export interface HashRoute {
  route: RouteName
  manifestoId: string | null
}

/* Redirect old section anchors (#events, #about, ...) to the new pages. */
const legacyHashes: Record<string, string> = {
  '#top': '#/',
  '#events': '#/events',
  '#about': '#/about',
  '#manifesto': '#/manifesto',
  '#achievements': '#/events',
  '#contact': '#/',
}

const knownRoutes: RouteName[] = ['home', 'events', 'about', 'manifesto', 'placements']

function parseHash(): HashRoute {
  const raw = window.location.hash
  const segments = raw.replace(/^#\/?/, '').split('/').filter(Boolean)
  const first = segments[0]?.toLowerCase() ?? ''

  if (!first) return { route: 'home', manifestoId: null }
  if (!knownRoutes.includes(first as RouteName)) return { route: 'not-found', manifestoId: null }

  return {
    route: first as RouteName,
    manifestoId: first === 'manifesto' && segments[1] ? segments[1] : null,
  }
}

export function useHashRoute(): HashRoute {
  const [current, setCurrent] = useState<HashRoute>(parseHash)

  useEffect(() => {
    const sync = () => {
      const mapped = legacyHashes[window.location.hash]
      if (mapped) {
        window.location.replace(mapped)
        return
      }
      setCurrent(parseHash())
      window.scrollTo(0, 0)
    }

    const initialMapped = legacyHashes[window.location.hash]
    if (initialMapped) window.location.replace(initialMapped)

    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return current
}

export function navigate(to: string): void {
  if (window.location.hash === to) {
    window.scrollTo(0, 0)
    return
  }
  window.location.hash = to
}
