import { content } from '../content/index.js'
import { Container } from './ui.jsx'

export default function Header() {
  const { name, shortName } = content.profile
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-canvas/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#main" className="font-semibold">
          <span className="sm:hidden">{shortName}</span>
          <span className="hidden sm:inline">{name}</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-4 text-body-sm">
          <a href="#contact" className="font-medium text-ink-muted hover:text-ink">
            Contact
          </a>
        </nav>
      </Container>
    </header>
  )
}
