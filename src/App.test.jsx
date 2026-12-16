import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import App from './App.jsx'
import { SECTION_ANCHORS } from './sections.js'
import facets from './content/facets.json'

describe.each(['csm', 'fde'])('App on the %s page', (facet) => {
  it('has exactly one h1, the facet headline', () => {
    render(<App facet={facet} />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent(facets[facet].headline)
  })

  it('has no CV, email or phone links', () => {
    const { container } = render(<App facet={facet} />)
    expect(container.querySelector('a[href$=".pdf"], a[href^="mailto:"], a[href^="tel:"]')).toBeNull()
  })

  it('every menu link points to a section on the page', () => {
    render(<App facet={facet} />)
    const links = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link')
    for (const link of links) expect(document.querySelector(link.getAttribute('href'))).not.toBeNull()
  })

  it('renders the sections in the order given by facets.json', () => {
    const { container } = render(<App facet={facet} />)
    const ids = [...container.querySelectorAll('main > section')].map((s) => s.id).filter((id) => id !== SECTION_ANCHORS.hero)
    expect(ids).toEqual(facets[facet].sections.map((s) => SECTION_ANCHORS[s]))
  })
})

describe('App specifics', () => {
  function withHash(hash, check) {
    const scrollIntoView = vi.fn()
    Element.prototype.scrollIntoView = scrollIntoView
    window.history.replaceState(null, '', `/${hash}`)
    try {
      check(scrollIntoView)
    } finally {
      window.history.replaceState(null, '', '/')
      delete Element.prototype.scrollIntoView
    }
  }

  it('scrolls to the section named in the URL after the first render', () => {
    withHash('#experience', (scrollIntoView) => {
      render(<App facet="csm" />)
      expect(scrollIntoView).toHaveBeenCalledTimes(1)
      expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById('experience'))
    })
  })

  it('ignores a malformed anchor in the URL', () => {
    withHash('#%E0%A4%A', (scrollIntoView) => {
      expect(() => render(<App facet="csm" />)).not.toThrow()
      expect(scrollIntoView).not.toHaveBeenCalled()
    })
  })

  it('fde never links to LinkedIn', () => {
    const { container } = render(<App facet="fde" />)
    expect(container.querySelector('a[href*="linkedin.com"]')).toBeNull()
  })

  it('csm links to LinkedIn and GitHub', () => {
    const { container } = render(<App facet="csm" />)
    expect(container.querySelector('a[href*="linkedin.com"]')).not.toBeNull()
    expect(container.querySelector('a[href="https://github.com/EmilioChacon"]')).not.toBeNull()
  })

  it.each([
    ['csm', ['/fde/']],
    ['fde', ['/']],
  ])('the %s page links to the other page only from the footer cross-link', (facet, expected) => {
    const { container } = render(<App facet={facet} />)
    expect([...container.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href'))).toEqual(expected)
  })

  it.each([
    ['csm', /See my FDE profile/, '/fde/'],
    ['fde', /See my CSM profile/, '/'],
  ])('shows the cross-link on the %s page', (facet, name, href) => {
    render(<App facet={facet} />)
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
  })

  it.each(['csm', 'fde'])('lists all three projects on the %s page', (facet) => {
    render(<App facet={facet} />)
    expect(screen.getAllByRole('link', { name: /Mi Diario Financiero|AirportOps|This portfolio/ })).toHaveLength(3)
  })

  it('fde lists the projects with their public links', () => {
    render(<App facet="fde" />)
    expect(screen.getByRole('link', { name: /AirportOps/ })).toHaveAttribute('href', 'https://github.com/EmilioChacon/AirportOps')
    expect(screen.getByRole('link', { name: /Mi Diario Financiero/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=AM_FFu9dAJQ',
    )
    expect(screen.getByRole('link', { name: /This portfolio/ })).toHaveAttribute(
      'href',
      'https://github.com/EmilioChacon/PORTFOLIO-CV-2026',
    )
  })

  it('fde shows the developer bullets first, csm the customer ones', () => {
    const { unmount } = render(<App facet="fde" />)
    expect(screen.getAllByText(/^Built billing and e-invoicing/)[0]).toBeInTheDocument()
    unmount()
    render(<App facet="csm" />)
    const experience = document.getElementById('experience')
    expect(experience.textContent.indexOf('Handled onboarding')).toBeLessThan(experience.textContent.indexOf('Built billing'))
  })
})
