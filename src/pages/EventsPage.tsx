import { PosterCarousel } from '../components/PosterCarousel'
import { eventCategories } from '../data/content'

export function EventsPage() {
  return (
    <section className="sec page">
      <div className="wrap">
        <div className="page-intro">
          <span className="wall-tag">PROGRAMMES // DEPARTMENT</span>
          <h1>Up on the wall</h1>
          <p>
            Workshops, builds, competitions, and the gatherings that make the department feel like
            a place rather than a timetable. Dates and registration links are added as events are
            confirmed.
          </p>
        </div>
        <div className="rule" />
        <div className="wall-groups">
          {eventCategories.map((category) => (
            <PosterCarousel key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
