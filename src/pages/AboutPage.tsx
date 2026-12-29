import { ArrowUpRight } from 'lucide-react'

const pillars = [
  {
    tag: '01',
    title: 'Technical programmes',
    text: 'Hands-on workshops, hackathons, and project showcases that go beyond the syllabus.',
  },
  {
    tag: '02',
    title: 'Student initiatives',
    text: 'Peer learning, alumni conversations, and career guidance led by students for students.',
  },
  {
    tag: '03',
    title: 'Department community',
    text: 'Cultural nights, sports, and shared spaces that bring every batch together.',
  },
]

export function AboutPage() {
  return (
    <section className="sec page">
      <div className="wrap">
        <div className="page-intro">
          <span className="wall-tag">THE ASSOCIATION // CET TRIVANDRUM</span>
          <h1>We learn it, we build it.</h1>
          <p>
            The Electrical Engineering Association of College of Engineering Trivandrum is a
            student-run forum for everything that happens around the department — technical,
            professional, and social.
          </p>
        </div>
        <div className="rule" />
        <div className="about">
          <p className="big">
            We <em>learn</em> it, <em>build</em> it, argue about it, and then show it off.
          </p>
          <div className="small">
            <p>
              The association is where students of the department try things the syllabus doesn't
              cover: technical programmes, workshops and student-run initiatives.
            </p>
            <p>
              It runs on curiosity, and on whoever turns up. Every workshop, poster, and promise on
              this site is put together by students who wanted the department to be a little more
              interesting.
            </p>
          </div>
        </div>
        <div className="pillars">
          {pillars.map((pillar) => (
            <article className="pillar" key={pillar.tag}>
              <span className="promise-id">{pillar.tag} // WHAT WE DO</span>
              <h2>{pillar.title}</h2>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
        <div className="btns">
          <a className="btn" href="#/events">See the events <ArrowUpRight size={18} /></a>
          <a className="btn alt" href="#/manifesto">Read the manifesto</a>
        </div>
      </div>
    </section>
  )
}
