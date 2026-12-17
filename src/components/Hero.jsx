import { ArrowDown } from 'lucide-react'
import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { ButtonLink, Container } from './ui.jsx'
import Clock from './Clock.jsx'

const SUBTITLE = 'mt-2 text-headline-sm font-semibold text-ink-muted md:text-[1.75rem] md:leading-9'

export default function Hero({ view }) {
  const { profile } = content
  const hasPhoto = Boolean(profile.photo)
  return (
    <section id={SECTION_ANCHORS.hero} className="pt-12 pb-16 md:pt-20 md:pb-20">
      <Container className={hasPhoto ? 'grid gap-12 lg:grid-cols-12 lg:gap-16' : ''}>
        <div className={hasPhoto ? 'lg:col-span-7' : 'max-w-3xl'}>
          <Clock />
          <h1 className="text-display-mobile font-semibold text-balance md:text-display">{view.headline}</h1>
          {view.showEmployer ? (
            <>
              <p className={SUBTITLE}>
                <span className="text-olive">@</span> {profile.now.company}
              </p>
              <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">{profile.now.about}</p>
            </>
          ) : (
            view.subtitle && <p className={SUBTITLE}>{view.subtitle}</p>
          )}
          <p className="mt-3 max-w-2xl text-body-lg">{view.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={`#${SECTION_ANCHORS.contact}`}>{profile.cta.primary}</ButtonLink>
            <ButtonLink href={`#${SECTION_ANCHORS.experience}`} variant="secondary">
              {profile.cta.secondary}
              <ArrowDown aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
          <dl className="mt-12 grid max-w-3xl gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-0">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="sm:px-6 sm:first:pl-0 sm:not-first:border-l sm:not-first:border-border">
                <dt className="text-label font-semibold uppercase text-terracotta-ink">{fact.label}</dt>
                <dd className="mt-1.5 text-body-md font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {hasPhoto && (
          <figure className="rounded-xl border border-border bg-surface p-3 lg:col-span-5">
            <img src={profile.photo} alt={profile.name} className="aspect-square w-full rounded-lg object-cover" />
          </figure>
        )}
      </Container>
    </section>
  )
}
