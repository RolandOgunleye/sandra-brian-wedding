import { useState } from 'react'
import { couple, rsvpDeadline } from '../data/wedding.js'
import { findGuest, readStored, writeStored } from '../lib.js'

const storageKey = (guest) => `sb-rsvp-${guest.email}`
const emptyForm = { att: 'Joyfully accepts', plus: '', notes: '' }

export default function Rsvp({ toast }) {
  const [lookup, setLookup] = useState('')
  const [guest, setGuest] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saved, setSaved] = useState(null)
  const [editing, setEditing] = useState(false)
  const [closed] = useState(() => new Date() > rsvpDeadline)
  const field = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }))

  const find = () => {
    if (lookup.trim().length < 3) return toast('Enter the email or phone on your invitation')
    const g = findGuest(lookup)
    if (!g) {
      setGuest(null)
      return toast('We couldn’t find that invitation')
    }
    // Load any reply this guest already saved in this browser.
    const previous = readStored(storageKey(g))
    setGuest(g)
    setSaved(previous)
    setForm(previous ? { att: previous.att, plus: previous.plus, notes: previous.notes } : emptyForm)
    setEditing(false)
    toast(`Invitation found — welcome, ${g.name.split(' ')[0]}`)
  }

  const save = () => {
    if (closed) return toast(`RSVPs closed on ${couple.rsvpBy}`)
    const reply = { ...form, plus: guest.plusOne ? form.plus.trim() : '', notes: form.notes.trim(), at: new Date().toLocaleString() }
    writeStored(storageKey(guest), reply)
    setSaved(reply)
    setEditing(false)
    toast(`RSVP saved — you can edit it any time before ${couple.rsvpBy}`)
  }

  return (
    <section id="rsvp">
      <div className="wrap">
        <p className="eyebrow">RSVP · By {couple.rsvpBy}</p>
        <h2 className="sec-title">Will You Join Us?</h2>
        <p className="sec-sub">Look up your invitation — you can edit your reply any time before the deadline.</p>
        <div className="card" style={{ maxWidth: 680, margin: '0 auto' }}>
          <label htmlFor="rsvp-lookup">Email or phone on your invitation</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              id="rsvp-lookup"
              value={lookup}
              onChange={(e) => setLookup(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && find()}
              placeholder="you@example.com"
            />
            <button className="btn" onClick={find}>Find</button>
          </div>
          <p className="note">Demo guests: alex@example.com · priya@example.com · 416-555-0789</p>
          {closed && <p className="note">The RSVP deadline has passed, so replies can no longer be changed.</p>}

          {guest && (!saved || editing) && (
            <div>
              <label htmlFor="rsvp-name">Your name</label>
              <input id="rsvp-name" value={guest.name} readOnly />
              <label htmlFor="rsvp-att">Attending?</label>
              <select id="rsvp-att" value={form.att} onChange={field('att')}>
                <option>Joyfully accepts</option>
                <option>Regretfully declines</option>
              </select>
              {guest.plusOne && (
                <>
                  <label htmlFor="rsvp-plus">Plus-one name</label>
                  <input id="rsvp-plus" value={form.plus} onChange={field('plus')} placeholder="Guest name" />
                </>
              )}
              <label htmlFor="rsvp-notes">Notes for us</label>
              <textarea id="rsvp-notes" rows={2} value={form.notes} onChange={field('notes')} />
              <button className="btn" style={{ width: '100%', marginTop: 14 }} onClick={save}>
                {saved ? 'Update RSVP' : 'Save RSVP'}
              </button>
            </div>
          )}

          {guest && saved && !editing && (
            <div className="rsvp-summary" style={{ marginTop: 14, borderTop: '1px solid var(--line)', paddingTop: 12 }}>
              <p><b>Your reply:</b> {saved.att}</p>
              {saved.plus && <p><b>Plus-one:</b> {saved.plus}</p>}
              {saved.notes && <p><b>Notes:</b> {saved.notes}</p>}
              <p className="note">Saved {saved.at}</p>
              <button className="btn light small" disabled={closed} onClick={() => setEditing(true)}>Edit RSVP</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
