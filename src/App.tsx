import { useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { useHashRoute } from './hooks/useHashRoute'
import type { RouteName } from './hooks/useHashRoute'
import { HomePage } from './pages/HomePage'
import { EventsPage } from './pages/EventsPage'
import { PlacementsPage } from './pages/PlacementsPage'
import { AboutPage } from './pages/AboutPage'
import { ManifestoPage } from './pages/ManifestoPage'
import { NotFoundPage } from './pages/NotFoundPage'

const pageTitles: Record<RouteName, string> = {
  home: 'EE Association · CET Trivandrum',
  events: 'Events · EE Association, CET',
  placements: 'Placements · EE Association, CET',
  about: 'About · EE Association, CET',
  manifesto: 'Manifesto · EE Association, CET',
  'not-found': 'Page not found · EE Association, CET',
}

export default function App() {
  const { route, manifestoId } = useHashRoute()

  useEffect(() => {
    document.title = pageTitles[route]
  }, [route])

  return (
    <div className="ee">
      <Header route={route} />
      <main id="main" tabIndex={-1}>
        {route === 'home' && <HomePage />}
        {route === 'events' && <EventsPage />}
        {route === 'placements' && <PlacementsPage />}
        {route === 'about' && <AboutPage />}
        {route === 'manifesto' && <ManifestoPage manifestoId={manifestoId} />}
        {route === 'not-found' && <NotFoundPage />}
      </main>
      <Footer />
    </div>
  )
}
