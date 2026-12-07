import { useCallback, useEffect, useRef, useState } from 'react'
import qrcode from 'qrcode-generator'
import { carousel, couple, mainNav, pages, spotifyPlaylist } from './data/wedding.js'
import { useCountdown } from './lib.js'

// Thin-line icons, 24x24, drawn with currentColor (styled by .i in index.css).
const ICONS = {
  house: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  book: 'M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14',
  frame: 'M3 4h18v16H3zM6 7h12v10H6zM6 15l4-4 3 3 2-2 3 3',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 100-8 4 4 0 000 8z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  envelope: 'M3 6h18v12H3zM3 6l9 7 9-7',
  cutlery: 'M5 3v5a2 2 0 004 0V3M7 3v18M17 3c-2 2-2 6 0 8v10',
  gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',
  compass: 'M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5z',
  hanger: 'M10 5a2 2 0 112 2v2L3 16h18l-9-7',
  sprig: 'M12 21V5M12 9c-3 0-5-2-5-4 3 0 5 2 5 4zM12 13c3 0 5-2 5-4-3 0-5 2-5 4zM12 17c-3 0-5-2-5-4 3 0 5 2 5 4z',
  chair: 'M7 3h10v9H7zM5 12h14M7 12v9M17 12v9M7 17h10',
  question: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17h.01',
  quill: 'M20 4C12 5 7 10 5 19M20 4c-1 6-5 10-11 11M9 15l-3 3',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  plane: 'M2 14l20-8-6 14-4-6zM12 14l4-4',
  columns: 'M3 9l9-5 9 5M5 9v10M10 9v10M14 9v10M19 9v10M3 20h18',
  suitcase: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',
}

export function Icon({ name }) {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

// Standard page section: eyebrow, title with fleuron, subtitle, then content.
export function Section({ id, style, eyebrow, title, script, sub, children }) {
  return (
    <section id={id} className="wrap" style={style}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && (
        <h2 className={'sec-title' + (script ? ' script' : '')} style={script ? { fontSize: 64 } : undefined}>
          {title}
        </h2>
      )}
      {sub && <p className="sec-sub">{sub}</p>}
      {children}
    </section>
  )
}

export function ThemeButton({ theme, onToggle, className = '' }) {
  const dark = theme === 'dark'
  return (
    <button
      className={'icon-btn ' + className}
      onClick={onToggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
    >
      <Icon name={dark ? 'sun' : 'moon'} />
      <span className="theme-label">{dark ? 'Light' : 'Dark'}</span>
    </button>
  )
}

export function Envelope({ phase, onOpen, theme, onTheme }) {
  const countdown = useCountdown()
  const open = () => phase === 'closed' && onOpen()
  const stroke = { strokeWidth: 1.2, vectorEffect: 'non-scaling-stroke' }
  return (
    <div id="envelope" className={phase === 'closed' ? '' : phase}>
      <ThemeButton className="env-theme" theme={theme} onToggle={onTheme} />
      <p style={{ letterSpacing: '.3em', fontSize: 12 }}>YOU&apos;RE INVITED</p>
      <div
        className="env"
        role="button"
        tabIndex={0}
        aria-label="Open invitation"
        onClick={open}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}
      >
        <div className="letter">
          <div className="script">{couple.names}</div>
          <small>request the pleasure of your company</small>
        </div>
        <svg className="pk" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="0,0 50,55 100,0 100,100 0,100" className="pk-poly" {...stroke} />
        </svg>
        <div className="flap">
          <svg viewBox="0 0 100 55" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="0,0 100,0 50,55" className="flap-poly" {...stroke} />
          </svg>
        </div>
        <div className="front">
          <div className="script" style={{ fontSize: 'clamp(32px,8vw,42px)' }}>{couple.names}</div>
          <div className="seal" style={{ margin: '10px auto' }}>{couple.initials}</div>
          <p style={{ margin: '6px 0 0' }}>Tap to open</p>
        </div>
      </div>
      <p style={{ opacity: 0.9, maxWidth: '92vw' }}>
        {couple.dateLong.replace(',', ' ·')} · {couple.venue}
      </p>
      <p style={{ fontFamily: "'Cormorant Garamond'", fontSize: 20 }}>
        {countdown.Days} days · {countdown.Hours} hrs · {countdown.Mins} mins to go
      </p>
    </div>
  )
}

export function Nav({ route, onReopen, theme, onTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef()

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!moreOpen) return
    const onDown = (e) => moreRef.current && !moreRef.current.contains(e.target) && setMoreOpen(false)
    const onKey = (e) => e.key === 'Escape' && setMoreOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  const main = pages.filter((p) => mainNav.includes(p.id))
  const more = pages.filter((p) => !mainNav.includes(p.id))
  const current = (id) => (route === id ? 'page' : undefined)

  return (
    <nav aria-label="Main">
      <div className="wrap navbar">
        <a className="brand" href="#home">{couple.names}</a>
        <div className="links">
          {main.map((p) => (
            <a key={p.id} href={'#' + p.id} aria-current={current(p.id)}>{p.short || p.label}</a>
          ))}
          <div className="more" ref={moreRef}>
            <button
              className={more.some((p) => p.id === route) ? 'on' : ''}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen((o) => !o)}
            >
              More ▾
            </button>
            {moreOpen && (
              <div className="dropdown">
                {more.map((p) => (
                  <a key={p.id} href={'#' + p.id} aria-current={current(p.id)}>
                    <Icon name={p.icon} />
                    {p.label}
                  </a>
                ))}
                <a href="#home" onClick={(e) => { e.preventDefault(); onReopen() }}>
                  <Icon name="envelope" />
                  Back to invitation
                </a>
              </div>
            )}
          </div>
        </div>
        <div className="nav-actions">
          <ThemeButton theme={theme} onToggle={onTheme} />
          <button className="icon-btn burger" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? '✕' : <Icon name="menu" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="wrap mobile-menu">
          {pages.map((p) => (
            <a key={p.id} href={'#' + p.id} aria-current={current(p.id)}>
              <Icon name={p.icon} />
              {p.label}
            </a>
          ))}
          <button onClick={() => { setMenuOpen(false); onReopen() }}>
            <Icon name="envelope" />
            Invitation
          </button>
        </div>
      )}
    </nav>
  )
}

export function PageNav({ id }) {
  if (id === 'home') return null
  const i = pages.findIndex((p) => p.id === id)
  const prev = pages[i - 1]
  const next = pages[i + 1]
  return (
    <div className={'pagenav' + (prev ? '' : ' solo')}>
      {prev && <a className="btn light small" href={'#' + prev.id}>← {prev.label}</a>}
      {next && <a className="btn light small" href={'#' + next.id}>{next.label} →</a>}
    </div>
  )
}

export function Carousel({ active }) {
  const count = carousel.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const step = useCallback((d) => setIndex((i) => (i + d + count) % count), [count])

  useEffect(() => {
    if (!active || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => step(1), 4200)
    return () => clearInterval(t)
  }, [active, paused, step])

  return (
    <div
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Photos of the couple"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {carousel.map((s, i) => (
          <figure key={i} className={'slide' + (i === index ? ' on' : '')} aria-hidden={i !== index} style={{ '--src': `url(${s.src})` }}>
            <img src={s.src} alt={s.alt} style={{ objectPosition: s.pos }} loading={i ? 'lazy' : 'eager'} />
          </figure>
        ))}
      </div>
      <button className="nav-btn prev" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
      <button className="nav-btn next" aria-label="Next photo" onClick={() => step(1)}>›</button>
      <div className="dots">
        {carousel.map((_, i) => (
          <button key={i} className={i === index ? 'on' : ''} aria-label={`Photo ${i + 1}`} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  )
}

export function QrCode({ text }) {
  let svg = ''
  try {
    const qr = qrcode(0, 'M')
    qr.addData(text)
    qr.make()
    svg = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true })
  } catch {
    svg = ''
  }
  // svg is generated locally by the QR library from our own URL, not user HTML.
  return svg ? (
    <div className="qr" role="img" aria-label="QR code linking to the guest photo upload" dangerouslySetInnerHTML={{ __html: svg }} />
  ) : (
    <div className="qr fallback"><code>{text}</code></div>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="script" style={{ fontSize: 44, color: 'var(--gold2)' }}>{couple.names}</div>
      <p>
        {couple.dateShort} · {couple.venue} · {couple.hashtag}
        <br />
        Frontend only for now: RSVPs are saved in this browser; payments and uploads are demos.
      </p>
    </footer>
  )
}

export function SpotifyPlayer() {
  const [min, setMin] = useState(() => window.innerWidth < 640)
  return (
    <div id="spotify" className={min ? 'min' : ''}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <b><Icon name="music" /> Wedding Vibes</b>
        <button
          onClick={() => setMin((m) => !m)}
          aria-label="Toggle player"
          style={{ background: 'none', border: 'none', color: 'var(--ink)', cursor: 'pointer', fontSize: 18 }}
        >
          —
        </button>
      </div>
      <iframe
        style={{ borderRadius: 10, marginTop: 8, border: 0 }}
        src={spotifyPlaylist}
        width="100%"
        height="152"
        loading="lazy"
        title="Wedding playlist on Spotify"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    </div>
  )
}
