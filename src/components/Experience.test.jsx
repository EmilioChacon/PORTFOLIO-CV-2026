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
    const titles = within(cards[0]).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)
    expect(titles).toEqual(['IT Customer Success Manager', 'Full Stack Developer & Technical Support'])
  })

  it('names the company under a grouped role only when it differs from the card', () => {
    const { container } = renderTimeline()
    expect(container.textContent).not.toContain('Kinnovis · Remote · Full-time')
    expect(container.textContent).toContain('Kypiq · Remote · Full-time')
    expect(container.textContent).toContain('Alicante Futura · Hybrid · Internship')
  })

  it('opens the Kinnovis card with the company and its total time', () => {
    const { cards } = renderTimeline()
    const text = cards[0].textContent
    const firstRole = text.indexOf('IT Customer Success Manager')
    for (const part of ['Kinnovis', 'Jul 2026 – Present', '6 months']) {
      expect(text.indexOf(part)).toBeGreaterThan(-1)
      expect(text.indexOf(part)).toBeLessThan(firstRole)
    }
    expect(within(cards[0]).getByRole('heading', { level: 3 })).toHaveTextContent('Kinnovis')
  })

  it('gives each role its own length inside the group', () => {
    const { cards } = renderTimeline()
    expect(within(cards[0]).getByText('2 months')).toBeInTheDocument()
    expect(within(cards[0]).getByText('4 months')).toBeInTheDocument()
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
    expect(screen.getByText('6 months')).toBeInTheDocument()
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
