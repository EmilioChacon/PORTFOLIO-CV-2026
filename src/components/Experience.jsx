import { bulletsFor, content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { ChipList, Section } from './ui.jsx'

export default function Experience({ view }) {
  const titles = content.profile.sectionTitles.experience
  return (
    <Section id={SECTION_ANCHORS.experience} eyebrow={titles.eyebrow} title={titles.title}>
      <ol className="space-y-6">
        {content.experience.map((entry) => (
          <li key={entry.id} className="rounded-xl border border-border bg-surface p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-headline-sm font-semibold">{entry.role}</h3>
                <p className="mt-1 text-body-md text-ink-muted">
                  {entry.company} · {entry.mode}
                </p>
              </div>
              <p className="shrink-0 self-start rounded-full bg-terracotta-subtle px-3 py-1 text-body-sm font-semibold text-terracotta-ink">
                {entry.start} – {entry.end ?? 'Present'}
              </p>
            </div>
            {entry.summary && <p className="mt-4 text-body-md">{entry.summary}</p>}
            <ul className="mt-4 list-disc space-y-2 pl-5 text-body-md text-ink-muted marker:text-terracotta">
              {bulletsFor(entry, view.id).map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {entry.skills?.length > 0 && (
              <div className="mt-5">
                <ChipList items={entry.skills} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
