import { ManifestoView } from '../components/Manifesto'
import { manifesto } from '../data/content'

interface ManifestoPageProps {
  manifestoId: string | null
}

export function ManifestoPage({ manifestoId }: ManifestoPageProps) {
  return (
    <section className="sec page">
      <div className="wrap">
        <div className="page-intro">
          <span className="wall-tag">MANIFESTO // PUBLIC LEDGER</span>
          <h1>Promises, tracked in public</h1>
          <p className="ledger-note">
            {manifesto.length} commitments for the department. Explore each one to see what it
            includes and follow its progress.
          </p>
        </div>
        <div className="rule" />
        <ManifestoView manifestoId={manifestoId} />
      </div>
    </section>
  )
}
