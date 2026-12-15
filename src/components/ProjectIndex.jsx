import { ArrowUpRight } from 'lucide-react'
import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { ChipList, Section } from './ui.jsx'

export default function ProjectIndex({ view }) {
  const titles = content.profile.sectionTitles.projects
  return (
    <Section id={SECTION_ANCHORS.projects} eyebrow={titles.eyebrow} title={titles.title}>
      <ol className="divide-y divide-border border-y border-border">
        {view.projects.map((project, i) => (
          <li key={project.id} className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
            <p aria-hidden="true" className="text-headline-sm font-semibold text-slate md:col-span-1">
              {String(i + 1).padStart(2, '0')}
            </p>
            <div className="md:col-span-7">
              <h3 className="text-headline-sm font-semibold">{project.title}</h3>
              <p className="mt-2 text-body-md text-ink-muted">{project.summary}</p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.linkLabel}: ${project.title}`}
                  className="mt-4 inline-flex items-center gap-1.5 font-semibold text-olive underline-offset-4 hover:underline"
                >
                  {project.linkLabel}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              )}
            </div>
            <div className="md:col-span-4">
              <ChipList items={project.tags} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
