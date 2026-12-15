import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { Eyebrow, Section } from './ui.jsx'

export default function NowBefore({ view }) {
  const titles = content.profile.sectionTitles.nowBefore
  const { now, before } = view.nowBefore
  return (
    <Section id={SECTION_ANCHORS.nowBefore} eyebrow={titles.eyebrow} title={titles.title}>
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Eyebrow>Now</Eyebrow>
          <p className="mt-3 text-headline-sm font-semibold">{now}</p>
        </div>
        <div className="md:col-span-7">
          <Eyebrow>Before</Eyebrow>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {before.map((item) => (
              <li key={item} className="py-3 text-body-md text-ink-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
