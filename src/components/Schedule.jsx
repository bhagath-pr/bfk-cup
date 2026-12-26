import { useState } from 'react'
import { FIXTURES } from '../data/tournament.js'

const FILTERS = ['All', 'Results', 'Group Stage', 'Knockouts']

export default function Schedule() {
  const [filter, setFilter] = useState('All')

  const visibleFixtures = FIXTURES.filter((match) => {
    if (filter === 'All') return true
    if (filter === 'Results') return match.status === 'final'
    return match.stage === filter
  })

  return (
    <section id="schedule" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Fixtures &amp; Results</span>
          <h2 className="section-title">Weekend Schedule</h2>
          <p className="section-lead">
            Follow every group match and knockout tie across both pitches. Sample fixtures shown
            below — update them in <code>src/data/tournament.js</code>.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter fixtures">
          {FILTERS.map((label) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={filter === label}
              className={`filter-btn${filter === label ? ' active' : ''}`}
              onClick={() => setFilter(label)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="fixtures-grid">
          {visibleFixtures.map((match) => (
            <article key={match.id} className="fixture-card">
              <div className="fixture-top">
                <span>
                  {match.group} · {match.day} · {match.pitch}
                </span>
                <span className={`fixture-pill ${match.status}`}>
                  {match.status === 'final' ? 'Full Time' : 'Upcoming'}
                </span>
              </div>

              <div className="fixture-teams">
                <span className="team-name">{match.home}</span>
                <span className={`fixture-score${match.score ? '' : ' vs'}`}>
                  {match.score ?? 'VS'}
                </span>
                <span className="team-name away">{match.away}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
