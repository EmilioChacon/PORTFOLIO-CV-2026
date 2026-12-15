import { content } from '../content/index.js'
import { Container } from './ui.jsx'

export default function Footer() {
  const { name, links } = content.profile
  const items = [
    { label: 'LinkedIn', href: links.linkedin },
    { label: 'GitHub', href: links.github },
    { label: 'How this site is built', href: `${links.repo}/tree/main/docs/sdlc` },
  ]
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-4 py-8 text-body-sm text-ink-muted md:flex-row md:items-center md:justify-between">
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
      </Container>
    </footer>
  )
}
