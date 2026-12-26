import { useEffect, useState } from 'react'
import { GLIMPSES } from '../data/tournament.js'

export default function Glimpses() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section id="glimpses" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Match-Day Gallery</span>
          <h2 className="section-title">Glimpses of BFK Cup</h2>
          <p className="section-lead">
            A quick look at the energy on and off the pitch. Click any photo to view it larger.
          </p>
        </div>

        <div className="glimpses-grid">
          {GLIMPSES.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="glimpse-card"
              onClick={() => setSelected(photo)}
            >
              <div className="glimpse-image-wrap">
                <img src={photo.src} alt={photo.title} loading="lazy" />
              </div>
              <div className="glimpse-body">
                <span className="glimpse-tag">{photo.tag}</span>
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <img src={selected.src} alt={selected.title} />
            <div className="lightbox-footer">
              <div>
                <span className="glimpse-tag">{selected.tag}</span>
                <h3>{selected.title}</h3>
                <p>{selected.caption}</p>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
