import { STANDINGS } from '../data/tournament.js'

export default function Standings() {
  return (
    <section id="standings" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Group Tables</span>
          <h2 className="section-title">Current Standings</h2>
          <p className="section-lead">
            Top two teams from each group advance to Sunday&apos;s semi-finals.
          </p>
        </div>

        <div className="standings-grid">
          {Object.entries(STANDINGS).map(([groupName, rows]) => (
            <div key={groupName} className="table-card">
              <h3 className="table-card-title">{groupName}</h3>
              <div className="table-wrap">
                <table className="standings-table">
                  <thead>
                    <tr>
                      <th className="col-team">Team</th>
                      <th>P</th>
                      <th>W</th>
                      <th>D</th>
                      <th>L</th>
                      <th>GD</th>
                      <th className="col-pts">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.team}>
                        <td className="col-team">{row.team}</td>
                        <td>{row.p}</td>
                        <td>{row.w}</td>
                        <td>{row.d}</td>
                        <td>{row.l}</td>
                        <td>{row.gd}</td>
                        <td className="col-pts">{row.pts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
