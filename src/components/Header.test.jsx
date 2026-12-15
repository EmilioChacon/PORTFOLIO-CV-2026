import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Header from './Header.jsx'

describe('Header', () => {
  it('marks the current track and links to the other one', () => {
    render(<Header facet="csm" />)
    expect(screen.getByRole('link', { name: 'CSM' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'FDE' })).toHaveAttribute('href', '/fde/')
  })

  it('has no track switcher on the home page', () => {
    render(<Header facet="home" />)
    expect(screen.queryByRole('link', { name: 'CSM' })).toBeNull()
  })
})
