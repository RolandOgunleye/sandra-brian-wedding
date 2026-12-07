import { Icon, Section } from '../components.jsx'
import { couple } from '../data/wedding.js'
import { mapsUrl } from '../lib.js'

export default function Travel() {
  return (
    <Section id="travel" eyebrow="Travel & Stay" title="Getting There">
      <div className="grid g3">
        <div className="card">
          <h3><Icon name="compass" />Airport & Shuttle</h3>
          <p>Fly into Toronto Pearson (YYZ) or Billy Bishop (YTZ). Shuttles run from the hotel every 30 min on the wedding day, 2–5 PM and 10 PM–1 AM.</p>
          <p>Check-in 3 PM · Check-out 11 AM</p>
        </div>
        <div className="card">
          <h3><Icon name="columns" />Room Block</h3>
          <p>
            <b>{couple.venue} Hotel</b> — quote code <b>{couple.roomCode}</b>. Book by <b>15 July 2027</b> for the group rate.
          </p>
          <a className="btn small" href={mapsUrl(`${couple.venue} ${couple.town}`)} target="_blank" rel="noopener noreferrer">Book / View Hotel</a>{' '}
          <a className="btn light small" href={mapsUrl(couple.town)} target="_blank" rel="noopener noreferrer">Map</a>
        </div>
        <div className="card">
          <h3><Icon name="suitcase" />Packing & Weather</h3>
          <p>Mid-September: 18–24°C days, cooler evenings. Bring a light jacket, comfortable shoes for the garden, and sunscreen for the terrace.</p>
          <p>
            <b>Travel agent:</b> Sarah Lee, Wander Travel — <a href="mailto:sarah@example.com">sarah@example.com</a> ·{' '}
            <a href="tel:+14165550100">416-555-0100</a>
          </p>
        </div>
      </div>
    </Section>
  )
}
