import { TOURNAMENT } from '../data/tournament.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <img
        src="/images/hero-match.jpg"
        alt="Amateur football players competing under warm evening floodlights"
        className="hero-bg"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="hero-dot" aria-hidden="true" />
          <span>{TOURNAMENT.edition}</span>
        </div>

        <h1 className="hero-title">{TOURNAMENT.name}</h1>
        <p className="hero-tagline">{TOURNAMENT.tagline}</p>
        <p className="hero-subtitle">{TOURNAMENT.subtitle}</p>

        <div className="hero-actions">
          <a href="#schedule" className="btn btn-primary">
            View Schedule
          </a>
          <a href="#glimpses" className="btn btn-ghost">
            See Glimpses
          </a>
        </div>

        <div className="hero-meta">
          <span>
            <strong>Dates:</strong> {TOURNAMENT.dates}
          </span>
          <span>
            <strong>Format:</strong> {TOURNAMENT.format}
          </span>
          <span>
            <strong>Venue:</strong> {TOURNAMENT.venue}
          </span>
        </div>
      </div>
    </section>
  )
}
