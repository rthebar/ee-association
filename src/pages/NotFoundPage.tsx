import { ArrowUpRight } from 'lucide-react'

export function NotFoundPage() {
  return (
    <section className="sec page">
      <div className="wrap">
        <div className="page-intro">
          <span className="wall-tag">404 // OFF THE MAP</span>
          <h1>That page blew a fuse.</h1>
          <p>The link you followed doesn't exist on this site.</p>
          <div className="btns">
            <a className="btn" href="#/">Back to home <ArrowUpRight size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
