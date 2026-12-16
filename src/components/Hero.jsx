import { MapPin } from 'lucide-react'
import { content } from '../content/index.js'
import { SECTION_ANCHORS } from '../sections.js'
import { ButtonLink, ChipList, Container, Eyebrow } from './ui.jsx'
import NowCard from './NowCard.jsx'
import { LinkedInIcon } from './icons.jsx'

export default function Hero({ view }) {
  const { profile } = content
  const isTrack = view.id !== 'home'
  return (
    <section id={SECTION_ANCHORS.hero} className="pt-10 pb-16 md:pt-16 md:pb-20">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-label font-semibold uppercase text-ink-muted">
            <MapPin aria-hidden="true" className="size-3.5 text-olive" />
            {profile.location} · {profile.workMode}
          </p>
          {view.eyebrow && <Eyebrow className="mb-3">{view.eyebrow}</Eyebrow>}
          <h1 className="text-display-mobile font-semibold text-balance md:text-display">{view.headline}</h1>
          <p className="mt-6 max-w-2xl text-body-lg text-ink-muted">{view.lead}</p>
          {view.metrics.map((metric) => (
            <p key={metric.id} className="mt-6 max-w-2xl border-l-2 border-terracotta pl-4 text-body-md font-medium">
              {metric.text}
            </p>
          ))}
          {view.chips.length > 0 && (
            <div className="mt-8">
              <ChipList items={view.chips} />
            </div>
          )}
          {isTrack && (
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#contact">Get in touch</ButtonLink>
              <ButtonLink href={profile.links.linkedin} variant="secondary" external>
                <LinkedInIcon />
                LinkedIn profile
              </ButtonLink>
            </div>
          )}
        </div>
        <div className="lg:col-span-5">
          {profile.photo ? (
            <figure className="rounded-xl border border-border bg-surface p-3">
              <img src={profile.photo} alt={profile.name} className="aspect-square w-full rounded-lg object-cover" />
            </figure>
          ) : (
            <NowCard />
          )}
        </div>
      </Container>
    </section>
  )
}
