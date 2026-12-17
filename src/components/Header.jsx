import { useId, useRef, useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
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

const ICON_BUTTON = 'inline-flex size-11 items-center justify-center rounded-full transition-colors'

export default function Header() {
  const { shortName, nav, cta } = content.profile
  const items = MENU.map(([section, label]) => ({ id: SECTION_ANCHORS[section], label: nav[label] }))
  const active = useActiveSection(items.map((item) => item.id))
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const menuButton = useRef(null)

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header
      onKeyDown={closeOnEscape}
      className="sticky top-4 z-10 mx-auto mt-4 w-[calc(100%-2rem)] max-w-5xl rounded-full border border-border bg-surface/90 backdrop-blur"
    >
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
        <div className="hidden md:block">
          <ButtonLink href={`#${SECTION_ANCHORS.contact}`} size="sm">
            {cta.primary}
          </ButtonLink>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={`#${SECTION_ANCHORS.contact}`}
            aria-label={cta.primary}
            className={`${ICON_BUTTON} bg-olive text-surface hover:bg-olive-deep`}
          >
            <Mail aria-hidden="true" className="size-5" />
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className={`${ICON_BUTTON} border border-border bg-surface text-ink hover:bg-surface-tinted`}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id={panelId}
          aria-label="Sections"
          className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-border bg-surface p-2 shadow-lg md:hidden"
        >
          <ul>
            {items.map((item) => {
              const current = item.id === active
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-body-md ${
                      current ? 'bg-olive-subtle font-semibold text-olive-deep' : 'text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
