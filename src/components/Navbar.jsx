import { useState } from 'react'
import { TOURNAMENT } from '../data/tournament.js'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#standings', label: 'Standings' },
  { href: '#glimpses', label: 'Glimpses' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const handleNavClick = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" onClick={handleNavClick}>
          <img src="/favicon.svg" alt="" className="brand-crest" />
          <span>{TOURNAMENT.name}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav className={`nav-links${open ? ' open' : ''}`} aria-label="Main navigation">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleNavClick}>
              {link.label}
            </a>
          ))}
          <a href="#info" className="nav-cta" onClick={handleNavClick}>
            Tournament Info
          </a>
        </nav>
      </div>
    </header>
  )
}
