import { ArrowUpRight } from 'lucide-react'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12 ${className}`}>{children}</div>
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`text-label font-semibold uppercase text-terracotta-ink ${className}`}>{children}</p>
}

export function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className="border-t border-border">
      <Container className="py-16 md:py-20">
        {eyebrow && <Eyebrow className="mb-2">{eyebrow}</Eyebrow>}
        {title && (
          <h2 id={`${id}-title`} className="mb-10 text-headline-lg-mobile font-semibold md:text-headline-lg">
            {title}
          </h2>
        )}
        {children}
      </Container>
    </section>
  )
}

const CHIP_TONES = {
  olive: 'bg-olive-subtle text-olive border-olive/20',
  terracotta: 'bg-terracotta-subtle text-terracotta-ink border-terracotta/30',
  neutral: 'bg-surface text-ink-muted border-border',
}

export function Chip({ children, tone = 'neutral' }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-body-sm font-medium ${CHIP_TONES[tone]}`}>
      {children}
    </span>
  )
}

export function ChipList({ items, tone }) {
  if (!items?.length) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <Chip tone={tone}>{item}</Chip>
        </li>
      ))}
    </ul>
  )
}

const BUTTON_VARIANTS = {
  primary: 'bg-olive text-surface hover:bg-olive-deep',
  secondary: 'border border-border text-ink hover:bg-surface-tinted',
}

const BUTTON_SIZES = {
  md: 'px-6 py-3 text-body-md',
  sm: 'px-4 py-2 text-body-sm',
}

export function ButtonLink({ href, variant = 'primary', size = 'md', external = false, children }) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a
      href={href}
      {...externalProps}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full font-semibold transition-colors ${BUTTON_SIZES[size]} ${BUTTON_VARIANTS[variant]}`}
    >
      {children}
      {external && <ArrowUpRight aria-hidden="true" className="size-4" />}
    </a>
  )
}
