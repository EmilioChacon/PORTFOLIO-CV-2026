import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Experience from './Experience.jsx'
import { getFacet } from '../content/index.js'

function renderTimeline() {
  const utils = render(<Experience view={getFacet('csm')} />)
  return { ...utils, cards: [...utils.container.querySelectorAll('ol > li')] }
}

beforeEach(() => vi.setSystemTime(new Date('2026-12-16T12:00:00Z')))
afterEach(() => vi.useRealTimers())

describe('Experience timeline', () => {
  it('groups the two Kinnovis roles in one card', () => {
    const { cards } = renderTimeline()
    expect(cards).toHaveLength(4)
    const titles = within(cards[0]).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles).toEqual(['IT Customer Success Manager', 'Full Stack Developer & Technical Support'])
  })

  it('puts company and mode under each title', () => {
    const { container } = renderTimeline()
    expect(container.textContent).toContain('Kinnovis · Remote · Full-time')
    expect(container.textContent).toContain('Kypiq · Remote · Full-time')
  })

  it('shows the two company descriptions', () => {
    renderTimeline()
    expect(screen.getByText('Award-winning self-storage software: rentals, billing and access control in one platform.')).toBeInTheDocument()
    expect(
      screen.getByText('Self-storage management software that lets operators across Spain rent units 24/7 and run their sites autonomously.'),
    ).toBeInTheDocument()
  })

  it('computes each role length', () => {
    renderTimeline()
    expect(screen.getByText('2 months')).toBeInTheDocument()
    expect(screen.getAllByText('4 months')).toHaveLength(2)
    expect(screen.getByText('1 yr 10 months')).toBeInTheDocument()
    expect(screen.getByText('1 yr 1 month')).toBeInTheDocument()
  })

  it('shows the current role as Present', () => {
    renderTimeline()
    expect(screen.getByText('Nov 2026 – Present')).toBeInTheDocument()
  })

  it('labels the pill bars', () => {
    renderTimeline()
    expect(screen.getAllByText('Tech stack')).toHaveLength(2)
    expect(screen.getAllByText('Skills')).toHaveLength(3)
  })

  it('has no subtitle under the heading', () => {
    renderTimeline()
    expect(screen.queryByText(/From today/)).toBeNull()
  })
})
