import { Section } from '../components.jsx'
import { couple, schedule } from '../data/wedding.js'
import { downloadIcs, mapsUrl } from '../lib.js'

export default function Schedule() {
  return (
    <Section id="schedule" eyebrow="Schedule" title="The Weekend">
      {schedule.map((day) => (
        <div key={day.day}>
          <h3 style={{ fontSize: 28, marginTop: 28 }}>{day.day}</h3>
          {day.items.map((e) => (
            <div key={e.title} className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', margin: '10px 0' }}>
              <div>
                <b>{e.time}</b> · <b style={{ fontFamily: 'Cormorant Garamond', fontSize: 22 }}>{e.title}</b>
                <br />
                <span style={{ color: 'var(--muted)' }}>{e.venue}{e.dress ? ` · Dress: ${e.dress}` : ''}</span>
              </div>
              <div>
                <button className="btn light small" onClick={() => downloadIcs(e)}>+ Calendar</button>{' '}
                <a className="btn light small" target="_blank" rel="noopener noreferrer" href={mapsUrl(`${e.venue} ${couple.town}`)}>Map</a>
              </div>
            </div>
          ))}
        </div>
      ))}
    </Section>
  )
}
