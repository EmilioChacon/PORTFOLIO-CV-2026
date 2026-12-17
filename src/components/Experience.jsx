import { bulletsFor, content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { groupRoles, roleLength, spanOf } from '../lib/experience.js'
import { Section } from './ui.jsx'

const METRIC_TEXTS = new Set(content.metrics.map((metric) => metric.text))
const DOT_CENTER = '2.25rem'

const EMPLOYERS = Object.fromEntries(content.employers.map((employer) => [employer.id, employer]))

// The date pill and the computed length under it. The pill is olive while the dates run to the present.
function Dates({ start, end, today }) {
  return (
    <div className="shrink-0 md:text-right">
      <p
        className={`inline-block rounded-full border px-3 py-1 text-label font-semibold whitespace-nowrap ${
          end ? 'border-border bg-surface-subtle text-ink' : 'border-olive bg-olive text-surface'
        }`}
      >
        {start} – {end ?? 'Present'}
      </p>
      <p className="mt-1 text-label text-ink-muted tabular-nums">{roleLength(start, end, today)}</p>
    </div>
  )
}

const HEADING_ROW = 'flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-6'
const ABOUT = 'mt-1 max-w-2xl text-body-sm text-ink-muted italic'

// The company and its total time, above the roles of a grouped card.
function EmployerHeader({ employer, roles, today }) {
  const { start, end } = spanOf(roles)
  return (
    <header className={HEADING_ROW}>
      <div>
        <h3 className="text-headline-sm font-semibold">{employer.name}</h3>
        <p className="mt-0.5 text-body-sm text-ink-muted">{employer.mode}</p>
        <p className={ABOUT}>{employer.about}</p>
      </div>
      <Dates start={start} end={end} today={today} />
    </header>
  )
}

// One role. Inside a grouped card the title is an <h4>, and the company line appears only for another company.
function Role({ entry, employer, facetId, today }) {
  const Title = employer ? 'h4' : 'h3'
  const ownCompany = !employer || entry.company !== employer.name
  return (
    <section className={employer ? 'mt-7 border-t border-border pt-7' : ''}>
      <div className={HEADING_ROW}>
        <div>
          <Title className="text-headline-sm font-semibold">{entry.role}</Title>
          {ownCompany && (
            <p className="mt-0.5 text-body-sm text-ink-muted">
              <b className="font-semibold text-ink">{entry.company}</b> · {entry.mode}
            </p>
          )}
          {ownCompany && entry.about && <p className={ABOUT}>{entry.about}</p>}
        </div>
        <Dates start={entry.start} end={entry.end} today={today} />
      </div>
      <ul className="mt-4 space-y-2.5">
        {bulletsFor(entry, facetId).map((bullet) => {
          const metric = METRIC_TEXTS.has(bullet)
          return (
            <li
              key={bullet}
              className={`relative pl-4 text-body-md before:absolute before:top-[0.6rem] before:left-0 before:size-1.5 before:rounded-full ${
                metric ? 'font-medium text-ink before:bg-terracotta' : 'text-ink-muted before:bg-olive'
              }`}
            >
              {bullet}
            </li>
          )
        })}
      </ul>
      {entry.skills?.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl bg-surface-subtle px-3.5 py-3">
          <p className="mr-1 text-label font-semibold uppercase text-terracotta-ink">{entry.skillsLabel ?? 'Skills'}</p>
          <ul className="flex flex-wrap gap-1.5">
            {entry.skills.map((skill) => (
              <li key={skill} className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-body-sm">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default function Experience({ view }) {
  const titles = content.profile.sectionTitles.experience
  const groups = groupRoles(content.experience)
  const today = new Date()
  return (
    <Section id={SECTION_ANCHORS.experience} eyebrow={titles.eyebrow} title={titles.title}>
      <ol className="space-y-6">
        {groups.map((roles, i) => {
          const current = roles.some((role) => !role.end)
          const employer = roles.length > 1 ? EMPLOYERS[roles[0].group] : undefined
          const line = {
            top: i === 0 ? DOT_CENTER : 0,
            bottom: i === groups.length - 1 ? `calc(100% - ${DOT_CENTER})` : '-1.5rem',
          }
          return (
            <li key={roles[0].id} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[2rem_minmax(0,1fr)] md:gap-x-4">
              <div aria-hidden="true" className="relative">
                <span className="absolute left-1/2 w-px -translate-x-1/2 bg-border" style={line} />
                <span
                  className={`absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
                    current ? 'border-olive bg-olive ring-4 ring-olive-subtle' : 'border-slate bg-surface'
                  }`}
                  style={{ top: DOT_CENTER }}
                />
              </div>
              <article className="rounded-xl border border-border bg-surface p-5 md:p-8">
                {employer && <EmployerHeader employer={employer} roles={roles} today={today} />}
                {roles.map((entry) => (
                  <Role key={entry.id} entry={entry} employer={employer} facetId={view.id} today={today} />
                ))}
              </article>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
