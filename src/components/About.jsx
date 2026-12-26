import { ABOUT_HIGHLIGHTS, STATS } from '../data/tournament.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">About the Cup</span>
          <h2 className="section-title">Grassroots Football, Proper Match Days</h2>
          <p className="section-lead">
            BFK Cup is a friendly yet fiercely contested amateur tournament built around community
            teams, short crisp games, and memorable weekends on the pitch.
          </p>
        </div>

        <div className="stats-grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="highlights-grid">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <article key={item.title} className="highlight-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
