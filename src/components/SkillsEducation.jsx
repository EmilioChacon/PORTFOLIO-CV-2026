import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { ChipList, Eyebrow, Section } from './ui.jsx'

export default function SkillsEducation({ view }) {
  const titles = content.profile.sectionTitles.skillsEducation
  const { education, certifications, languages } = content.education
  return (
    <Section id={SECTION_ANCHORS.skillsEducation} eyebrow={titles.eyebrow} title={titles.title}>
      <div className="grid gap-6 lg:grid-cols-12">
        <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {view.skillGroups.map((group) => (
            <li key={group.label} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="text-body-md font-semibold">{group.label}</h3>
              <div className="mt-4">
                <ChipList items={group.items} />
              </div>
            </li>
          ))}
        </ul>
        <div className="space-y-8 rounded-xl border border-border bg-surface p-6 md:p-8 lg:col-span-5">
          <div>
            <Eyebrow>Education</Eyebrow>
            <ul className="mt-4 space-y-4">
              {education.map((item) => (
                <li key={item.title} className="border-l-2 border-terracotta pl-4">
                  <p className="text-body-sm font-semibold text-terracotta-ink">{item.period}</p>
                  <h3 className="text-body-md font-semibold">{item.title}</h3>
                  <p className="text-body-sm text-ink-muted">{item.institution}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Certifications</Eyebrow>
            <ul className="mt-4 space-y-3">
              {certifications.map((item) => (
                <li key={item.title} className="text-body-md">
                  <span className="font-semibold">{item.title}</span>
                  <span className="block text-body-sm text-ink-muted">
                    {item.issuer} · {item.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Languages</Eyebrow>
            <ul className="mt-4 space-y-1 text-body-md">
              {languages.map((item) => (
                <li key={item.name}>
                  <span className="font-semibold">{item.name}</span> · <span className="text-ink-muted">{item.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
