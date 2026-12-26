import { INFO_ITEMS } from '../data/tournament.js'

export default function Info() {
  return (
    <section id="info" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Key Details</span>
          <h2 className="section-title">Tournament Info</h2>
          <p className="section-lead">
            Everything captains, players, and supporters need before heading to the ground.
          </p>
        </div>

        <div className="info-grid">
          {INFO_ITEMS.map((item) => (
            <article key={item.label} className="info-card">
              <h3>{item.label}</h3>
              <ul>
                {item.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="sample-note">
          Note: The dates, teams, scores, venue, and contact details on this starter page are
          sample placeholders. Update them in <code>src/data/tournament.js</code> and replace the
          photos in <code>public/images/</code> whenever your real tournament assets are ready.
        </p>
      </div>
    </section>
  )
}
