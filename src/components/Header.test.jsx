import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import Header from './Header.jsx'

class FakeObserver {
  static last
  constructor(callback) {
    this.callback = callback
    FakeObserver.last = this
  }
  observe() {}
  disconnect() {}
}

afterEach(() => vi.unstubAllGlobals())

describe('Header', () => {
  it('links each menu item to a section of this page', () => {
    render(<Header />)
    const links = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link')
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['About', '#about'],
      ['Projects', '#projects'],
      ['Experience', '#experience'],
      ['Skills', '#skills'],
      ['Contact', '#contact'],
    ])
  })

  it('has a Get in touch button to #contact', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#contact')
  })

  it('links the name to #about', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /Emilio/ })).toHaveAttribute('href', '#about')
  })

  it('has no link that leaves the page', () => {
    const { container } = render(<Header />)
    const hrefs = [...container.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))
    expect(hrefs.every((href) => href.startsWith('#'))).toBe(true)
  })

  it('marks the section in view', () => {
    vi.stubGlobal('IntersectionObserver', FakeObserver)
    render(
      <>
        <Header />
        <section id="experience" />
      </>,
    )
    act(() => FakeObserver.last.callback([{ target: document.getElementById('experience'), isIntersecting: true }]))
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current')
  })
})
