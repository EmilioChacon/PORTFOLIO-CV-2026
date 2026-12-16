import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Header from './Header.jsx'

describe('Header', () => {
  it.each(['csm', 'fde'])('has no track switcher on the %s page', (facet) => {
    render(<Header facet={facet} />)
    expect(screen.queryByRole('link', { name: 'CSM' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'FDE' })).toBeNull()
  })
})
