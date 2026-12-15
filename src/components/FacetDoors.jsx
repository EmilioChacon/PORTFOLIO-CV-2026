import { ArrowRight } from 'lucide-react'
import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { ChipList, Eyebrow, Section } from './ui.jsx'

export default function FacetDoors({ view }) {
  const titles = content.profile.sectionTitles.doors
  return (
    <Section id={SECTION_ANCHORS.doors} eyebrow={titles.eyebrow} title={titles.title}>
      <ul className="grid gap-6 md:grid-cols-2">
        {view.doors.map((door) => (
          <li key={door.href}>
            <a
              href={door.href}
              className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition hover:border-slate hover:shadow-lift md:p-8"
            >
              <Eyebrow>{door.label}</Eyebrow>
              <h3 className="mt-3 text-headline-sm font-semibold">{door.title}</h3>
              <p className="mt-3 text-body-md text-ink-muted">{door.text}</p>
              <div className="mt-6">
                <ChipList items={door.chips} tone="olive" />
              </div>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-olive">
                {door.cta}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
