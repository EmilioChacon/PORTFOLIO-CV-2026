import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero.jsx'
import { getFacet, content } from '../content/index.js'

describe('Hero on the CSM page', () => {
  it('uses the role as the only h1', () => {
    render(<Hero view={getFacet('csm')} />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent('IT Customer Success Manager')
  })

  it('names the employer and says what it does', () => {
    const { container } = render(<Hero view={getFacet('csm')} />)
    expect(container.textContent).toContain('@ Kinnovis')
    expect(screen.getByText(content.profile.now.about)).toBeInTheDocument()
  })

  it('links the two buttons to contact and experience', () => {
    render(<Hero view={getFacet('csm')} />)
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#contact')
    expect(screen.getByRole('link', { name: /More about me/ })).toHaveAttribute('href', '#experience')
  })

  it('has no link that leaves the page', () => {
    const { container } = render(<Hero view={getFacet('csm')} />)
    const hrefs = [...container.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))
    expect(hrefs.every((href) => href.startsWith('#'))).toBe(true)
  })

  it('shows the facts strip', () => {
    render(<Hero view={getFacet('csm')} />)
    for (const text of ['Based in', 'Madrid, Spain', 'Works', 'Remote · EMEA', 'Languages', 'English C1 · Spanish']) {
      expect(screen.getByText(text)).toBeInTheDocument()
    }
  })

  it('shows no image while the profile has no photo', () => {
    render(<Hero view={getFacet('csm')} />)
    expect(screen.queryByRole('img')).toBeNull()
  })
})

describe('Hero on the FDE page', () => {
  it('uses the profile name as the h1 and the subtitle under it, with no employer line', () => {
    const { container } = render(<Hero view={getFacet('fde')} />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Forward Deployed Engineer')
    expect(screen.getByText('I build and debug integrations next to the customer.')).toBeInTheDocument()
    expect(container.textContent).not.toContain('@ Kinnovis')
  })
})
