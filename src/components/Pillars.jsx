import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { Eyebrow, Section } from './ui.jsx'

export default function Pillars({ view }) {
  const titles = content.profile.sectionTitles.pillars
  return (
    <Section id={SECTION_ANCHORS.pillars} eyebrow={titles.eyebrow} title={titles.title}>
      <ol className="grid gap-6 sm:grid-cols-2">
        {view.pillars.map((pillar, i) => (
          <li key={pillar.title} className="rounded-xl border border-border bg-surface p-6 md:p-8">
            <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
            <h3 className="mt-3 text-headline-sm font-semibold">{pillar.title}</h3>
            <p className="mt-3 text-body-md text-ink-muted">{pillar.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
