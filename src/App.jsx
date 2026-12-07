import { useEffect, useRef, useState } from 'react'
import { Envelope, Footer, Icon, Nav, PageNav, SpotifyPlayer } from './components.jsx'
import { couple, pages } from './data/wedding.js'
import { useToast } from './lib.js'
import Home from './pages/Home.jsx'
import Story from './pages/Story.jsx'
import Gallery from './pages/Gallery.jsx'
import GuestPhotos from './pages/GuestPhotos.jsx'
import Schedule from './pages/Schedule.jsx'
import Rsvp from './pages/Rsvp.jsx'
import Menu from './pages/Menu.jsx'
import Registry from './pages/Registry.jsx'
import Travel from './pages/Travel.jsx'
import Attire from './pages/Attire.jsx'
import ThingsToDo from './pages/ThingsToDo.jsx'
import Seating from './pages/Seating.jsx'
import Faq from './pages/Faq.jsx'
import GuestBook from './pages/GuestBook.jsx'

const pageIds = pages.map((p) => p.id)
const labels = Object.fromEntries(pages.map((p) => [p.id, p.label]))
const routeFromHash = () => {
  const id = window.location.hash.replace('#', '').toLowerCase()
  return pageIds.includes(id) ? id : 'home'
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash)
  // Deep links (e.g. the QR code to #guestphotos) skip the envelope.
  const [phase, setPhase] = useState(() => (routeFromHash() !== 'home' ? 'open' : 'closed'))
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const [toastMessage, toast] = useToast()
  const openTimer = useRef()

  useEffect(() => {
    const onHash = () => {
      const r = routeFromHash()
      setRoute(r)
      if (r !== 'home') {
        clearTimeout(openTimer.current)
        setPhase('open')
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = (route === 'home' ? '' : labels[route] + ' — ') + `${couple.names} — Wedding`
  }, [route])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme)
    try {
      localStorage.setItem('wedding-theme', theme)
    } catch {
      /* theme just won't persist */
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const openEnvelope = () => {
    setPhase('opening')
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    openTimer.current = setTimeout(() => setPhase('open'), reduced ? 50 : 2000)
  }

  const reopenEnvelope = () => {
    clearTimeout(openTimer.current)
    if (window.location.hash !== '#home') window.location.hash = 'home'
    window.scrollTo({ top: 0, behavior: 'instant' })
    setRoute('home')
    setPhase('closed')
  }

  const content = {
    home: <Home opened={phase === 'open' && route === 'home'} />,
    story: <Story />,
    gallery: <Gallery />,
    guestphotos: <GuestPhotos toast={toast} />,
    schedule: <Schedule />,
    rsvp: <Rsvp toast={toast} />,
    menu: <Menu toast={toast} />,
    registry: <Registry toast={toast} />,
    travel: <Travel />,
    attire: <Attire />,
    things: <ThingsToDo />,
    seating: <Seating toast={toast} />,
    faq: <Faq />,
    guestbook: <GuestBook toast={toast} />,
  }

  return (
    <>
      <Envelope phase={phase} onOpen={openEnvelope} theme={theme} onTheme={toggleTheme} />
      {/* inert while the envelope covers the page, so keyboard focus can't wander behind it */}
      <div inert={phase !== 'open'}>
        {/* key remounts the nav on page change, which closes its menus */}
        <Nav key={route} route={route} onReopen={reopenEnvelope} theme={theme} onTheme={toggleTheme} />
        {/* every page stays mounted (hidden) so form input survives switching pages */}
        {pageIds.map((id) => (
          <main key={id} id={'page-' + id} className="page" hidden={route !== id}>
            {content[id]}
            <PageNav id={id} />
          </main>
        ))}
        <Footer />
        <SpotifyPlayer />
        <button className="reopen" aria-label="Back to invitation" title="Back to invitation" onClick={reopenEnvelope}>
          <Icon name="envelope" />
        </button>
      </div>
      <div className="toast" role="status" style={{ display: toastMessage ? 'block' : 'none' }}>{toastMessage}</div>
    </>
  )
}
