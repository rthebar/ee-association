import { PosterCarousel } from '../components/PosterCarousel'
import { placementCategories } from '../data/content'

export function PlacementsPage() {
  return (
    <section className="sec page">
      <div className="wrap">
        <div className="page-intro">
          <span className="wall-tag">CAREERS // CAMPUS RECRUITMENT</span>
          <h1>Placements</h1>
          <p>
            Placement drives, internship openings, and preparation sessions — all on one wall.
            Drop in the official posters as each announcement goes live.
          </p>
        </div>
        <div className="rule" />
        <div className="wall-groups">
          {placementCategories.map((category) => (
            <PosterCarousel
              key={category.id}
              category={category}
              placeholderLabel="PLACEMENT POSTER"
              actionLabel="View poster"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
