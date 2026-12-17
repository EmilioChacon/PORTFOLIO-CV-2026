import { ArrowRight } from 'lucide-react'
import { content } from '../content/index.js'
import { Container } from './ui.jsx'
import { profileLinksFor } from './profileLinks.js'

export default function Footer({ view }) {
  const { name, links } = content.profile
  const { crossLink } = view
  const items = [
    ...profileLinksFor(view).map(({ label, href }) => ({ label, href })),
    { label: 'How this site is built', href: `${links.repo}/tree/main/docs/sdlc` },
  ]
  return (
    <footer className="border-t border-border">
      <Container className="py-10">
        <p className="text-body-md">
          {crossLink.text}{' '}
          <a href={crossLink.href} className="inline-flex items-center gap-1 font-semibold text-olive underline-offset-4 hover:underline">
            {crossLink.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </p>
        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 text-body-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {name}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {items.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}
