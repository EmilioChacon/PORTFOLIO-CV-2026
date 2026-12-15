import { content } from '../content/index.js'
import { Container } from './ui.jsx'

const TRACKS = [
  { id: 'csm', label: 'CSM', href: '/csm/' },
  { id: 'fde', label: 'FDE', href: '/fde/' },
]

export default function Header({ facet }) {
  const { name, shortName } = content.profile
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-canvas/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="/" className="font-semibold">
          <span className="sm:hidden">{shortName}</span>
          <span className="hidden sm:inline">{name}</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-4 text-body-sm">
          {facet !== 'home' && (
            <ul aria-label="Track" className="flex rounded-md border border-border bg-surface p-0.5">
              {TRACKS.map((track) => {
                const current = track.id === facet
                return (
                  <li key={track.id}>
                    <a
                      href={track.href}
                      aria-current={current ? 'page' : undefined}
                      className={`block rounded-sm px-3 py-1 font-semibold transition-colors ${
                        current ? 'bg-olive text-canvas' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {track.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
          <a href="#contact" className="font-medium text-ink-muted hover:text-ink">
            Contact
          </a>
        </nav>
      </Container>
    </header>
  )
}
