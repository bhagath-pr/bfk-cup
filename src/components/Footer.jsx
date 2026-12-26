import { TOURNAMENT } from '../data/tournament.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">{TOURNAMENT.name}</div>
          <div>Amateur community football tournament · {new Date().getFullYear()}</div>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#schedule">Schedule</a>
          <a href="#standings">Standings</a>
          <a href="#glimpses">Glimpses</a>
          <a href="#info">Info</a>
        </div>
      </div>
    </footer>
  )
}
