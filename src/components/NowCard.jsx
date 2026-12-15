import { Languages, MapPin } from 'lucide-react'
import { content } from '../content/index.js'

export default function NowCard() {
  const { now, location, workMode, languages } = content.profile
  return (
    <aside aria-label="Now" className="rounded-xl border border-border bg-surface p-6 md:p-8">
      <p className="text-label font-semibold uppercase text-terracotta-ink">Now</p>
      <p className="mt-3 text-headline-sm font-semibold">{now.role}</p>
      <p className="mt-1 text-body-md text-ink-muted">
        {now.company} · {now.context}
      </p>
      <p className="mt-1 text-body-sm text-ink-muted">Since {now.since}</p>
      <dl className="mt-6 space-y-3 border-t border-border pt-6 text-body-sm">
        <div className="flex items-start gap-3">
          <dt>
            <MapPin aria-hidden="true" className="size-4 text-olive" />
            <span className="sr-only">Location</span>
          </dt>
          <dd>
            {location} · {workMode}
          </dd>
        </div>
        <div className="flex items-start gap-3">
          <dt>
            <Languages aria-hidden="true" className="size-4 text-olive" />
            <span className="sr-only">Languages</span>
          </dt>
          <dd>{languages.join(' · ')}</dd>
        </div>
      </dl>
    </aside>
  )
}
