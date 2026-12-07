import { Carousel, Icon, Section } from '../components.jsx'
import { couple, pages } from '../data/wedding.js'
import { useCountdown } from '../lib.js'

export default function Home({ opened }) {
  const countdown = useCountdown()
  return (
    <>
      <header className="hero">
        {/* key restarts the entrance animation each time the envelope opens */}
        <Carousel key={opened ? 'open' : 'closed'} active={opened} />
        <div className="wrap hero-copy">
        <div className="lace">❦ ❦ ❦</div>
        <p className="eyebrow">Together with their families</p>
        <h1 className="script">{couple.names}</h1>
        <p style={{ fontFamily: "'Cormorant Garamond'", fontSize: 24 }}>
          {couple.dateLong} · {couple.venue}, {couple.town}
        </p>
        <div className="count">
          {Object.entries(countdown).map(([unit, n]) => (
            <div key={unit}>
              <b>{n}</b>
              {unit}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn" href="#rsvp">RSVP Now</a>
          <a className="btn light" href="#schedule">View Schedule</a>
        </div>
        </div>
      </header>
      <p className="wrap" style={{ maxWidth: 640, margin: '48px auto 0', textAlign: 'center', color: 'var(--muted)' }}>
        Welcome to our wedding website — everything you need for the weekend is below.
      </p>
      <Section style={{ paddingTop: 20 }} title="Explore" sub="Everything in one place">
        <div className="grid g4 hub">
          {pages.filter((p) => p.id !== 'home').map((p) => (
            <a key={p.id} href={'#' + p.id}>
              <div className="card" style={{ textAlign: 'center' }}>
                <div className="ico"><Icon name={p.icon} /></div>
                <h3>{p.label}</h3>
              </div>
            </a>
          ))}
        </div>
      </Section>
    </>
  )
}
