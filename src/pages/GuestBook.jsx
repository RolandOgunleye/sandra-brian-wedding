import { useRef, useState } from 'react'
import { fileToDataUrl } from '../lib.js'

export default function GuestBook({ toast }) {
  const [entries, setEntries] = useState([{ id: 0, n: 'Priya S.', m: 'So happy for you both — counting down to September!' }])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [file, setFile] = useState(null)
  const fileInput = useRef()

  const sign = async () => {
    if (!name.trim() || !message.trim()) return toast('Add your name and a message')
    const img = file ? await fileToDataUrl(file) : undefined
    setEntries((list) => [{ id: Date.now(), n: name.trim(), m: message.trim(), img }, ...list])
    setName('')
    setMessage('')
    setFile(null)
    if (fileInput.current) fileInput.current.value = ''
    toast('Thank you for signing our guest book')
  }

  return (
    <section id="guestbook">
      <div className="wrap">
        <p className="eyebrow">Guest Book</p>
        <h2 className="sec-title">Leave a Message</h2>
        <p className="sec-sub">Messages appear publicly below.</p>
        <div className="card" style={{ maxWidth: 680, margin: '0 auto' }}>
          <label htmlFor="gb-name">Your name</label>
          <input id="gb-name" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="gb-msg">
            Message <span style={{ float: 'right' }}>{message.length} / 1,000</span>
          </label>
          <textarea id="gb-msg" rows={4} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} />
          <label htmlFor="gb-photo">Photo (optional)</label>
          <input id="gb-photo" type="file" accept="image/*" ref={fileInput} onChange={(e) => setFile(e.target.files[0] || null)} />
          <button className="btn" style={{ width: '100%', marginTop: 12 }} onClick={sign}>Sign Guest Book</button>
        </div>
        <div style={{ maxWidth: 680, margin: '20px auto 0' }}>
          {entries.map((e) => (
            <div className="card" style={{ margin: '10px 0' }} key={e.id}>
              <b>{e.n}</b>
              <p>{e.m}</p>
              {e.img && <div className="ph"><img src={e.img} alt={`Shared by ${e.n}`} /></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
