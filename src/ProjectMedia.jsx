import React, { useState } from 'react'

export default function ProjectMedia({ project, language, text }) {
  const [index, setIndex] = useState(0)
  const { media, cover } = project
  const current = media[index]
  const heading = language === 'en' ? 'Project media' : 'Galería del proyecto'

  return (
    <section className="project-media" aria-label={heading}>
      <figure className="media-viewer">
        {current.kind === 'video' ? (
          <video key={current.src} src={current.src} poster={cover.src} controls playsInline preload="none" aria-label={current[language]} />
        ) : (
          <img src={current.src} alt={current[language]} />
        )}
        <figcaption className="media-caption" aria-live="polite">
          <span>{current[language]}</span>
          {media.length > 1 && <span>{index + 1} / {media.length}</span>}
        </figcaption>
      </figure>

      {media.length > 1 && (
        <div className="media-controls">
          <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0}>{text.previous}</button>
          <div className="media-thumbnails" role="group" aria-label={heading}>
            {media.map((item, position) => (
              <button
                key={item.src}
                type="button"
                aria-label={item[language]}
                title={item[language]}
                aria-pressed={position === index}
                onClick={() => setIndex(position)}
              >
                {item.kind === 'image'
                  ? <img src={item.src} alt="" loading="lazy" />
                  : <span aria-hidden="true">▶</span>}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setIndex(index + 1)} disabled={index === media.length - 1}>{text.next}</button>
        </div>
      )}
    </section>
  )
}
