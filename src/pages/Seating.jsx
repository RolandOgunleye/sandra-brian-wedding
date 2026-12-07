import { useState } from 'react'
import { Icon } from '../components.jsx'
import { seating } from '../data/wedding.js'

export default function Seating({ toast }) {
  const [search, setSearch] = useState('')
  const [song, setSong] = useState('')
  const [by, setBy] = useState('')
  const [requests, setRequests] = useState([])

  const q = search.toLowerCase().trim()
  const match = q && Object.keys(seating).find((name) => name.includes(q))
  const result = q ? (match ? `You are seated at ${seating[match]}` : 'Not found yet — seating is finalised in August 2027') : ''

  const sendSong = () => {
    if (!song.trim()) return
    setRequests((r) => [...r, { song: song.trim(), by: by.trim() }])
    setSong('')
    setBy('')
    toast('Song request sent to the DJ')
  }

  return (
    <section id="seating">
      <div className="wrap">
        <p className="eyebrow">Reception</p>
        <h2 className="sec-title">Find Your Table</h2>
        <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
          <label htmlFor="seat-search">Search your name</label>
          <input id="seat-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Try: Alex, Priya, or Jordan" />
          <p style={{ fontFamily: "'Cormorant Garamond'", fontSize: 22, textAlign: 'center' }} role="status">{result}</p>
        </div>
        <div className="card" style={{ maxWidth: 560, margin: '18px auto 0' }}>
          <h3><Icon name="music" />Request a Song</h3>
          <label htmlFor="song">Song & artist</label>
          <input id="song" value={song} onChange={(e) => setSong(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendSong()} placeholder="ABBA — Dancing Queen" />
          <label htmlFor="song-by">Your name</label>
          <input id="song-by" value={by} onChange={(e) => setBy(e.target.value)} placeholder="Name" />
          <button className="btn" style={{ width: '100%', marginTop: 10 }} onClick={sendSong}>Send to the DJ</button>
          <ul>
            {requests.map((r, i) => (
              <li key={i}>{r.song}{r.by ? ` (from ${r.by})` : ''} — added to the DJ list</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
