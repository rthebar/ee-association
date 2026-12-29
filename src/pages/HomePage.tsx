import { ArrowUpRight } from 'lucide-react'
import { Drip } from '../components/Drip'
import { PosterCarousel } from '../components/PosterCarousel'
import { PromiseCard } from '../components/Manifesto'
import { eventCategories, manifesto, placementCategories } from '../data/content'

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>
            Power on,<br />
            <span className="red">CET.<Drip /></span>
          </h1>
          <div className="hero-row">
            <div>
              <p>
                The Electrical Engineering Association of College of Engineering Trivandrum.
                Workshops, projects, placements, and a manifesto we have to answer for.
              </p>
              <div className="btns">
                <a className="btn" href="#/events">See what's on <ArrowUpRight size={18} /></a>
                <a className="btn alt" href="#/manifesto">Check the manifesto</a>
              </div>
            </div>
            <div className="stamp">EE · CET<small>TRIVANDRUM</small></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="rule" />
          <div className="section-head">
            <h2>Up on the wall</h2>
            <a className="section-link" href="#/events">All events <ArrowUpRight size={16} /></a>
          </div>
          <PosterCarousel category={eventCategories[0]} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="section-head">
            <h2>Placements</h2>
            <a className="section-link" href="#/placements">Placement posters <ArrowUpRight size={16} /></a>
          </div>
          <PosterCarousel
            category={placementCategories[0]}
            placeholderLabel="PLACEMENT POSTER"
            actionLabel="View poster"
          />
        </div>
      </section>

      <section id="about" className="sec">
        <div className="wrap">
          <div className="about">
            <p className="big">
              We <em>learn</em> it, <em>build</em> it, argue about it, and then show it off.
            </p>
            <div className="small">
              <p>
                The association is where students of the department try things the syllabus doesn't
                cover: technical programmes, workshops and student-run initiatives.
              </p>
              <p>It runs on curiosity, and on whoever turns up.</p>
              <a className="section-link" href="#/about">About the association <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="rule" />
          <div className="section-head">
            <h2>Promises, tracked in public</h2>
            <a className="section-link" href="#/manifesto">All {manifesto.length} promises <ArrowUpRight size={16} /></a>
          </div>
          <p className="ledger-note">
            Explore each commitment to see what it includes and follow its progress.
          </p>
          <div className="ledger">
            {manifesto.slice(0, 3).map((item, index) => (
              <PromiseCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
