import { Section } from '../components.jsx'
import { attireAvoid, attireEncourage, attireLooks, palette } from '../data/wedding.js'

export default function Attire() {
  return (
    <Section id="attire" eyebrow="Guest Attire" title="Garden Formal" sub="Colour palette — please draw from these tones">
      <div className="grid g4">
        {palette.map(([name, hex]) => (
          <div key={name}>
            <div className="swatch" style={{ background: hex }} />
            <p style={{ textAlign: 'center' }}>{name}<br /><small>{hex}</small></p>
          </div>
        ))}
      </div>
      <div className="grid g2" style={{ marginTop: 18 }}>
        <div className="card">
          <h3>We Encourage</h3>
          <ul>{attireEncourage.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="card">
          <h3>Please Avoid</h3>
          <ul>{attireAvoid.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
      <div className="grid g3" style={{ marginTop: 18 }}>
        {attireLooks.map((src, i) => (
          <div className="ph" key={i}><img src={src} alt={`Example look ${i + 1}`} /></div>
        ))}
      </div>
    </Section>
  )
}
