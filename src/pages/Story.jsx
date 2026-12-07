import { Section } from '../components.jsx'
import { story } from '../data/wedding.js'

export default function Story() {
  return (
    <Section id="story" eyebrow="Our Story" title="How we got here" script>
      <div className="grid g2" style={{ marginTop: 28 }}>
        {story.map((s) => (
          <article className="card" key={s.title}>
            <div className="ph"><img src={s.img} alt={s.title} /></div>
            <h3 style={{ fontSize: 32 }}>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
