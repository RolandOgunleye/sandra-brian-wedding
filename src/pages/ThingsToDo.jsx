import { useState } from 'react'
import { Section } from '../components.jsx'
import { thingCategories, thingsToDo } from '../data/wedding.js'

export default function ThingsToDo() {
  const [category, setCategory] = useState('All')
  const shown = thingsToDo.filter(([cat]) => category === 'All' || cat === category)

  return (
    <Section id="things" eyebrow="Things To Do" title="Make a Weekend of It">
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
        {thingCategories.map((c) => (
          <button key={c} className={'chip' + (category === c ? ' on' : '')} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="grid g3">
        {shown.map(([cat, title, text]) => (
          <div className="card" key={title}>
            <span className="pill">{cat}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
