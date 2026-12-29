import { ArrowLeft, ChevronRight } from 'lucide-react'
import { manifesto } from '../data/content'
import type { ManifestoItem } from '../data/content'

function promiseStatus(progress: number | null): string {
  if (progress === null) return 'Progress pending'
  if (progress === 100) return 'Completed'
  if (progress > 0) return 'In progress'
  return 'Not started'
}

export function PromiseCard({ item, index }: { item: ManifestoItem; index: number }) {
  return (
    <a
      className="promise-card"
      href={`#/manifesto/${item.id}`}
      aria-label={`View details for ${item.title}`}
    >
      <span className="promise-card-top">
        <span className="promise-id">P{String(index + 1).padStart(3, '0')}</span>
        <span className="promise-status">{promiseStatus(item.progress)}</span>
      </span>
      <span className="promise-title">{item.title}</span>
      <span className="promise-subtitle">{item.subtitle}</span>
      <span className="promise-progress-head">
        <span>Progress</span>
        <span>{item.progress === null ? 'Not updated' : `${item.progress}%`}</span>
      </span>
      <span className="promise-track">
        <span className="promise-fill" style={{ display: 'block', width: `${item.progress ?? 0}%` }} />
      </span>
      <span className="promise-card-bottom">
        <span>{item.activities.length} focus areas</span>
        <span className="promise-open">View details <ChevronRight size={16} /></span>
      </span>
    </a>
  )
}

interface ManifestoViewProps {
  manifestoId: string | null
}

export function ManifestoView({ manifestoId }: ManifestoViewProps) {
  if (manifestoId) {
    const selected = manifesto.find((item) => item.id === manifestoId)
    if (!selected) {
      return (
        <div className="promise-detail">
          <a className="promise-back" href="#/manifesto">
            <ArrowLeft size={17} /> Back to all promises
          </a>
          <h3>Promise not found</h3>
          <p className="promise-detail-description">That commitment isn’t on the ledger.</p>
        </div>
      )
    }
    return (
      <article className="promise-detail">
        <a className="promise-back" href="#/manifesto">
          <ArrowLeft size={17} /> Back to all promises
        </a>
        <div className="promise-id">{selected.id.replace('-', ' ')}</div>
        <h3>{selected.title}</h3>
        <p className="promise-detail-subtitle">{selected.subtitle}</p>
        <p className="promise-detail-description">{selected.description}</p>
        <div className="promise-detail-progress">
          <div className="promise-progress-head">
            <span>Overall completion</span>
            <span>{selected.progress === null ? 'Update pending' : `${selected.progress}%`}</span>
          </div>
          <div
            className="promise-track"
            role="progressbar"
            aria-label={`${selected.title} completion`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={selected.progress ?? 0}
            aria-valuetext={selected.progress === null ? 'Progress not yet updated' : `${selected.progress}% complete`}
          >
            <div className="promise-fill" style={{ width: `${selected.progress ?? 0}%` }} />
          </div>
        </div>
        <h4>What this promise includes</h4>
        <ul className="promise-activity-list">
          {selected.activities.map((activity) => <li key={activity}>{activity}</li>)}
        </ul>
      </article>
    )
  }

  return (
    <div className="ledger">
      {manifesto.map((item, index) => (
        <PromiseCard key={item.id} item={item} index={index} />
      ))}
    </div>
  )
}
