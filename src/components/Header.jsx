import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { useActiveSection } from '../lib/useActiveSection.js'
import { ButtonLink } from './ui.jsx'

// Menu entries: section key in SECTION_ANCHORS → label key in profile.nav.
const MENU = [
  ['hero', 'about'],
  ['projects', 'projects'],
  ['experience', 'experience'],
  ['skillsEducation', 'skills'],
  ['contact', 'contact'],
]

export default function Header() {
  const { shortName, nav, cta } = content.profile
  const items = MENU.map(([section, label]) => ({ id: SECTION_ANCHORS[section], label: nav[label] }))
  const active = useActiveSection(items.map((item) => item.id))

  return (
    <header className="sticky top-4 z-10 mx-auto mt-4 w-[calc(100%-2rem)] max-w-5xl rounded-full border border-border bg-surface/90 backdrop-blur">
      <div className="flex h-[60px] items-center justify-between gap-4 pr-2 pl-6">
        <a href={`#${SECTION_ANCHORS.hero}`} className="font-semibold tracking-tight">
          {shortName}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 text-body-sm md:flex">
          {items.map((item) => {
            const current = item.id === active
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={current ? 'true' : undefined}
                className={
                  current
                    ? 'border-b border-olive-deep pb-0.5 font-semibold text-olive-deep'
                    : 'text-ink-muted transition-colors hover:text-ink'
                }
              >
                {item.label}
              </a>
            )
          })}
        </nav>
        <ButtonLink href={`#${SECTION_ANCHORS.contact}`} size="sm">
          {cta.primary}
        </ButtonLink>
      </div>
    </header>
  )
}
