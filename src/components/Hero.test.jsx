import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero.jsx'
import { getFacet, content } from '../content/index.js'

describe('Hero', () => {
  it('shows the Now card instead of a photo when the profile has no photo', () => {
    render(<Hero view={getFacet('csm')} />)
    expect(screen.getByText(content.profile.now.role)).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
  })

  it('renders the headline as the only h1', () => {
    render(<Hero view={getFacet('fde')} />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(getFacet('fde').headline)
  })

  it('shows the facet metrics under the lead', () => {
    render(<Hero view={getFacet('csm')} />)
    expect(screen.getByText(getFacet('csm').metrics[0].text)).toBeInTheDocument()
  })
})
