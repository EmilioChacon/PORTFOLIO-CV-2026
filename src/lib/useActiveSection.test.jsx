import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { useActiveSection } from './useActiveSection.js'

class FakeObserver {
  static last
  constructor(callback) {
    this.callback = callback
    FakeObserver.last = this
  }
  observe() {}
  disconnect() {}
}

function Probe({ ids }) {
  const active = useActiveSection(ids)
  return <p data-testid="active">{active ?? 'none'}</p>
}

function Page() {
  return (
    <>
      <section id="a" />
      <section id="b" />
      <Probe ids={['a', 'b']} />
    </>
  )
}

afterEach(() => vi.unstubAllGlobals())

describe('useActiveSection', () => {
  it('returns the id of the intersecting section', () => {
    vi.stubGlobal('IntersectionObserver', FakeObserver)
    render(<Page />)
    expect(screen.getByTestId('active')).toHaveTextContent('none')
    act(() => FakeObserver.last.callback([{ target: document.getElementById('b'), isIntersecting: true }]))
    expect(screen.getByTestId('active')).toHaveTextContent('b')
  })

  it('returns null when IntersectionObserver is missing', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    render(<Page />)
    expect(screen.getByTestId('active')).toHaveTextContent('none')
  })
})
