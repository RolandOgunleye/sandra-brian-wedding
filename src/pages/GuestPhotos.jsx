import { useEffect, useRef, useState } from 'react'
import { Icon, QrCode } from '../components.jsx'
import { guestPhotos } from '../data/wedding.js'
import { fileToDataUrl, findGuest } from '../lib.js'

function PhotoWall({ photos, onClose, onUpload }) {
  const [index, setIndex] = useState(0)
  const [fresh, setFresh] = useState(false)
  const lastCount = useRef(photos.length)

  // A new upload jumps the wall to the newest photo and flashes "New photo".
  useEffect(() => {
    if (photos.length > lastCount.current) {
      lastCount.current = photos.length
      setIndex(0)
      setFresh(true)
      const t = setTimeout(() => setFresh(false), 3500)
      return () => clearTimeout(t)
    }
    lastCount.current = photos.length
  }, [photos.length])

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (photos.length ? (i + 1) % photos.length : 0)), 3500)
    return () => clearInterval(t)
  }, [photos.length])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const current = photos.length ? index % photos.length : 0
  const photo = photos[current]

  return (
    <div className="wall" role="dialog" aria-label="Live photo wall">
      <header>
        <span className="live"><i /> Live Photo Wall</span>
        <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <label className="btn gold small" style={{ cursor: 'pointer', margin: 0 }}>
            + Add Photo
            <input type="file" accept="image/*" hidden onChange={onUpload} />
          </label>
          <button className="btn light small" onClick={onClose}>✕ Close</button>
        </span>
      </header>
      <div className="stage">
        {fresh && <span className="fresh">New photo</span>}
        {photo && <img key={current + photo.src.slice(-30)} src={photo.src} alt="Shared by a guest" />}
      </div>
      <div className="strip">
        {photos.slice(0, 12).map((p, i) => (
          <button key={i} className={i === current ? 'on' : ''} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`}>
            <img src={p.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function GuestPhotos({ toast }) {
  const [lookup, setLookup] = useState('')
  const [message, setMessage] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [filter, setFilter] = useState('all')
  const [photos, setPhotos] = useState(guestPhotos)
  const [wallOpen, setWallOpen] = useState(false)
  const pageUrl = window.location.href.split('#')[0] + '#guestphotos'

  const unlock = () => {
    const guest = findGuest(lookup)
    if (!guest) return setMessage('We couldn’t match that to an invitation. Try the email or phone it was sent to.')
    setMessage(`Welcome, ${guest.name.split(' ')[0]}! You are unlocked.`)
    setUnlocked(true)
  }

  const upload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const src = await fileToDataUrl(file)
    setPhotos((list) => [{ src, me: true, fav: false }, ...list])
    toast('Photo added to the wall')
    e.target.value = ''
  }

  const toggle = (i, field) => setPhotos((list) => list.map((p, j) => (j === i ? { ...p, [field]: !p[field] } : p)))

  const shown = photos
    .map((p, i) => ({ ...p, i }))
    .filter((p) => filter === 'all' || (filter === 'me' && p.me) || (filter === 'fav' && p.fav))

  return (
    <section id="guestphotos">
      <div className="wrap">
        <p className="eyebrow">Guest Photos</p>
        <h2 className="sec-title">Share Your Moments</h2>
        <p className="sec-sub">Gated by your invitation email or phone. Uploads appear here and on the live photo wall.</p>
        <div className="card" style={{ maxWidth: 640, margin: '0 auto 20px' }}>
          <label htmlFor="gp-lookup">Invitation email or phone</label>
          <input
            id="gp-lookup"
            value={lookup}
            onChange={(e) => setLookup(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && unlock()}
            placeholder="you@example.com or 416…"
          />
          <button className="btn" style={{ marginTop: 12, width: '100%' }} onClick={unlock}>Unlock Guest Photos</button>
          <p style={{ color: 'var(--muted)' }} role="status">{message}</p>
          <p className="note">Demo guests: alex@example.com · priya@example.com · 416-555-0789</p>
          <div style={{ border: '2px dashed var(--line)', padding: 16, textAlign: 'center', marginTop: 10 }}>
            <b><Icon name="camera" /> Table QR code</b>
            <p style={{ margin: 4 }}>Scan at your table to jump straight here.</p>
            <QrCode text={pageUrl} />
          </div>
        </div>
        {unlocked && (
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 8 }}>
              {[['all', 'Everyone'], ['me', 'Only Me'], ['fav', '♥ Favourites']].map(([key, label]) => (
                <button key={key} className={'chip' + (filter === key ? ' on' : '')} onClick={() => setFilter(key)}>{label}</button>
              ))}
              <button className="chip" onClick={() => setWallOpen(true)}>▶ Live Photo Wall</button>
              <label className="btn gold small" style={{ cursor: 'pointer', margin: 0 }}>
                + Upload Photo
                <input type="file" accept="image/*" hidden onChange={upload} />
              </label>
            </div>
            <p className="note" style={{ textAlign: 'center', margin: '0 0 14px' }}>
              Tap “Tag me” on a photo to put it in your “Only Me” view.
            </p>
            <div className="grid g3">
              {shown.length === 0 && <p>No photos in this view yet.</p>}
              {shown.map((p) => (
                <div key={p.i} className="ph" style={{ position: 'relative' }}>
                  <img src={p.src} alt="Guest upload" />
                  <button className={'tag' + (p.me ? ' on' : '')} onClick={() => toggle(p.i, 'me')}>{p.me ? '✓ Me' : 'Tag me'}</button>
                  <button className="fav" aria-label="Favourite" aria-pressed={p.fav} onClick={() => toggle(p.i, 'fav')}>{p.fav ? '♥' : '♡'}</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {wallOpen && <PhotoWall photos={photos} onClose={() => setWallOpen(false)} onUpload={upload} />}
    </section>
  )
}
