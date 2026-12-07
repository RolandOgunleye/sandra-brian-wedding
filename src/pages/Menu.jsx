import { useState } from 'react'
import { Section } from '../components.jsx'
import { entrees } from '../data/wedding.js'

export default function Menu({ toast }) {
  const [name, setName] = useState('')
  const [entree, setEntree] = useState(entrees[0])
  const [diet, setDiet] = useState('')
  const [choices, setChoices] = useState({}) // keyed by lower-case name, so re-saving a name updates it

  const save = () => {
    const n = name.trim()
    if (!n) return toast('Enter the guest’s name')
    const key = n.toLowerCase()
    const existed = key in choices
    setChoices((c) => ({ ...c, [key]: { name: n, entree, diet: diet.trim() } }))
    toast(existed ? `Updated ${n}’s entrée` : 'Menu choice saved')
    setName('')
    setDiet('')
  }

  return (
    <Section
      id="menu"
      eyebrow="Menu"
      title="Choose Your Entrée"
      sub="Separate from your RSVP — one entrée per guest. Changing your meal doesn't change your attendance."
    >
      <div className="card" style={{ maxWidth: 680, margin: '0 auto' }}>
        <label htmlFor="menu-name">Guest name</label>
        <input id="menu-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        <label htmlFor="menu-entree">Entrée</label>
        <select id="menu-entree" value={entree} onChange={(e) => setEntree(e.target.value)}>
          {entrees.map((e) => <option key={e}>{e}</option>)}
        </select>
        <label htmlFor="menu-diet">Dietary restrictions / allergies</label>
        <textarea id="menu-diet" rows={2} value={diet} onChange={(e) => setDiet(e.target.value)} placeholder="e.g. nut allergy, gluten-free" />
        <button className="btn" style={{ width: '100%', marginTop: 12 }} onClick={save}>Save Menu Choice</button>
        {Object.values(choices).length > 0 && (
          <div style={{ marginTop: 16, borderTop: '1px solid var(--line)', paddingTop: 10 }}>
            {Object.values(choices).map((c) => (
              <p key={c.name} style={{ margin: '.3em 0' }}>
                <b>{c.name}</b> — {c.entree}
                {c.diet && <span style={{ color: 'var(--muted)' }}> · {c.diet}</span>}
              </p>
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}
