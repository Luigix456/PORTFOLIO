import React, { useRef, useState } from 'react'

export default function ProjectMedia({ project, language, text }) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: '' })
  const swipeStart = useRef(null)
  const { media, cover } = project
  const current = media[index]
  const hasSlides = media.length > 1
  const heading = language === 'en' ? 'Project media' : 'Galería del proyecto'
  const navigation = language === 'en' ? 'Go to media item' : 'Ir a un archivo de la galería'

  function move(offset) {
    setSlide(({ index: previousIndex }) => ({
      index: (previousIndex + offset + media.length) % media.length,
      direction: offset < 0 ? 'previous' : 'next',
    }))
  }

  function select(position) {
    if (position === index) return
    setSlide({ index: position, direction: position < index ? 'previous' : 'next' })
  }

  function onKeyDown(event) {
    if (event.target.closest('video') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  function startSwipe(event) {
    if (event.pointerType !== 'touch' || !event.isPrimary || event.target.closest('button, video')) return
    swipeStart.current = { x: event.clientX, y: event.clientY }
  }

  function endSwipe(event) {
    if (!event.isPrimary || !swipeStart.current) return
    const deltaX = event.clientX - swipeStart.current.x
    const deltaY = event.clientY - swipeStart.current.y
    swipeStart.current = null
    if (Math.abs(deltaX) >= 40 && Math.abs(deltaX) > Math.abs(deltaY)) move(deltaX < 0 ? 1 : -1)
  }

  return (
    <section className="project-media" aria-label={heading}>
      <figure className="media-viewer" onKeyDown={hasSlides ? onKeyDown : undefined}>
        <div
          className={`media-stage media-stage--${current.kind}`}
          onPointerDown={hasSlides ? startSwipe : undefined}
          onPointerUp={hasSlides ? endSwipe : undefined}
          onPointerCancel={() => { swipeStart.current = null }}
        >
          <div className="media-slide" data-direction={direction} key={current.src}>
            {current.kind === 'video' ? (
              <video src={current.src} poster={cover.src} controls playsInline preload="none" aria-label={current[language]} />
            ) : (
              <img src={current.src} alt={current[language]} draggable={false} />
            )}
          </div>
          {hasSlides && (
            <>
              <button className="media-arrow media-arrow--previous" type="button" aria-label={text.previous} onClick={() => move(-1)} />
              <button className="media-arrow media-arrow--next" type="button" aria-label={text.next} onClick={() => move(1)} />
            </>
          )}
        </div>
        <figcaption className="media-footer">
          <div className="media-caption" aria-live="polite" aria-atomic="true">
            <span>{current[language]}</span>
            {hasSlides && <span>{index + 1} / {media.length}</span>}
          </div>
          {hasSlides && (
            <div className="media-dots" role="group" aria-label={navigation}>
              {media.map((item, position) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={item[language]}
                  title={item[language]}
                  aria-current={position === index ? 'true' : undefined}
                  onClick={() => select(position)}
                />
              ))}
            </div>
          )}
        </figcaption>
      </figure>
    </section>
  )
}
