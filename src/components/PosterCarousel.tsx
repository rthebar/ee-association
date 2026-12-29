import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { PosterCategory } from '../data/content'

interface PosterCarouselProps {
  category: PosterCategory
  placeholderLabel?: string
  actionLabel?: string
}

export function PosterCarousel({
  category,
  placeholderLabel = 'EVENT POSTER',
  actionLabel = 'Register / Details',
}: PosterCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 4)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    updateArrows()
    track.addEventListener('scroll', updateArrows, { passive: true })
    const observer = new ResizeObserver(updateArrows)
    observer.observe(track)
    return () => {
      track.removeEventListener('scroll', updateArrows)
      observer.disconnect()
    }
  }, [updateArrows, category.items.length])

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    const amount = Math.max(280, Math.round(track.clientWidth * 0.7))
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollTrack(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollTrack(1)
    }
  }

  return (
    <div className="wall-sub">
      <div className="wall-sub-head">
        <div>
          <span className="wall-tag">{category.tag}</span>
          <h3>{category.title}</h3>
        </div>
        <div className="wall-controls">
          <span className="wall-hint">
            SLIDE TO EXPLORE [{category.items.length} {category.items.length === 1 ? 'POSTER' : 'POSTERS'}]
          </span>
          <div className="wall-arrows">
            <button
              type="button"
              className="arrow-btn"
              onClick={() => scrollTrack(-1)}
              disabled={!canPrev}
              aria-label={`Scroll ${category.title} left`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="arrow-btn"
              onClick={() => scrollTrack(1)}
              disabled={!canNext}
              aria-label={`Scroll ${category.title} right`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        className="poster-track"
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label={`${category.title} carousel`}
        onKeyDown={onKeyDown}
      >
        {category.items.map((poster, idx) => (
          <article className="poster-card" key={poster.title}>
            <div className="poster-media">
              <span className="poster-badge">{poster.status}</span>
              <span className="poster-num">#{String(idx + 1).padStart(2, '0')}</span>
              {poster.photo ? (
                <img src={poster.photo} alt={poster.title} loading="lazy" />
              ) : (
                <div className="poster-placeholder">
                  <span>{placeholderLabel}</span>
                  <small>3 : 4 RATIO</small>
                </div>
              )}
            </div>
            <div className="poster-body">
              <h4>{poster.title}</h4>
              <p>{poster.blurb}</p>
              {poster.href && (
                <a className="poster-action" href={poster.href} target="_blank" rel="noreferrer">
                  {actionLabel} <ArrowUpRight size={15} />
                </a>
              )}
              <footer>
                <span>{poster.date}</span>
                <span>{poster.kind}</span>
              </footer>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
