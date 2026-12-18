import { useEffect, useRef, useState } from 'react'

export default function MediaLightbox({ images, initialIndex, onClose }) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [isZoomed, setIsZoomed] = useState(false)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const activeImage = images[activeIndex]

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault()
        setActiveIndex((index) => (index - 1 + images.length) % images.length)
        setIsZoomed(false)
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault()
        setActiveIndex((index) => (index + 1) % images.length)
        setIsZoomed(false)
      } else if (event.key === 'Tab' && dialogRef.current) {
        const controls = [...dialogRef.current.querySelectorAll('button:not(:disabled)')]
        const firstControl = controls[0]
        const lastControl = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === firstControl) {
          event.preventDefault()
          lastControl?.focus()
        } else if (!event.shiftKey && document.activeElement === lastControl) {
          event.preventDefault()
          firstControl?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [images.length, onClose])

  function moveBy(offset) {
    setActiveIndex((index) => (index + offset + images.length) % images.length)
    setIsZoomed(false)
  }

  function closeFromBackdrop(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="media-lightbox" onClick={closeFromBackdrop}>
      <section className="media-lightbox-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Image detail viewer">
        <header className="media-lightbox-toolbar">
          <p className="media-lightbox-counter" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </p>
          <div className="media-lightbox-controls">
            <button type="button" className="lightbox-control lightbox-zoom" onClick={() => setIsZoomed((zoomed) => !zoomed)}>
              {isZoomed ? 'Fit' : 'Zoom 100%'}
            </button>
            <button type="button" className="lightbox-control lightbox-arrow" aria-label="Previous image" disabled={images.length < 2} onClick={() => moveBy(-1)}>←</button>
            <button type="button" className="lightbox-control lightbox-arrow" aria-label="Next image" disabled={images.length < 2} onClick={() => moveBy(1)}>→</button>
            <button ref={closeButtonRef} type="button" className="lightbox-control lightbox-close" aria-label="Close image viewer" onClick={onClose}>×</button>
          </div>
        </header>

        <div className={`media-lightbox-stage${isZoomed ? ' is-zoomed' : ''}`}>
          <button
            className="media-lightbox-image-button"
            type="button"
            aria-label={isZoomed ? 'Fit image to screen' : 'Zoom image to 100 percent'}
            onClick={() => setIsZoomed((zoomed) => !zoomed)}
          >
            <img src={activeImage.src} alt={activeImage.alt} />
          </button>
        </div>

        <footer className="media-lightbox-caption">
          <p>{activeImage.caption || activeImage.alt}</p>
        </footer>
      </section>
    </div>
  )
}