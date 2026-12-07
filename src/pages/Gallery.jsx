import { useCallback, useEffect, useState } from 'react'
import { Section } from '../components.jsx'
import { gallery } from '../data/wedding.js'

export default function Gallery() {
  const [open, setOpen] = useState(null) // index of the photo in the lightbox, or null
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Escape') setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, step])

  return (
    <>
      <Section id="gallery" eyebrow="Gallery" title="The Couple" sub="Tap any photo to open the lightbox">
        <div className="grid g3">
          {gallery.map((src, i) => (
            <button
              key={i}
              className="ph"
              style={{ cursor: 'pointer', width: '100%' }}
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </Section>
      <div className={'lightbox' + (open !== null ? ' open' : '')} role="dialog" aria-label="Photo viewer" aria-hidden={open === null}>
        <button className="btn gold" onClick={() => setOpen(null)}>✕ Close</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
          <button className="btn" onClick={() => step(-1)}>‹ Prev</button>
          {open !== null && <img src={gallery[open]} alt={`Gallery item ${open + 1} of ${gallery.length}`} />}
          <button className="btn" onClick={() => step(1)}>Next ›</button>
        </div>
        <p>{open !== null ? `${open + 1} / ${gallery.length}` : ''}</p>
      </div>
    </>
  )
}
