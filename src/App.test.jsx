import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App.jsx'
import { SECTION_ANCHORS } from './sections.js'
import facets from './content/facets.json'

describe.each(['home', 'csm', 'fde'])('App on the %s page', (facet) => {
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

  it('renders the sections in the order given by facets.json', () => {
    const { container } = render(<App facet={facet} />)
    const ids = [...container.querySelectorAll('main > section')].map((s) => s.id).filter((id) => id !== 'top')
    expect(ids).toEqual(facets[facet].sections.map((s) => SECTION_ANCHORS[s]))
  })
})

describe('App specifics', () => {
  it('home links to both track pages', () => {
    const { container } = render(<App facet="home" />)
    expect(container.querySelector('main a[href="/csm/"]')).not.toBeNull()
    expect(container.querySelector('main a[href="/fde/"]')).not.toBeNull()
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
