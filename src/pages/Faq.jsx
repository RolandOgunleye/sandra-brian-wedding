import { Section } from '../components.jsx'
import { faq } from '../data/wedding.js'

export default function Faq() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions">
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
