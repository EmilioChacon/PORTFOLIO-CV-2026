import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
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

  it('has Get in touch links to #contact, a text button and a phone icon button', () => {
    render(<Header />)
    const links = screen.getAllByRole('link', { name: 'Get in touch' })
    expect(links).toHaveLength(2)
    for (const link of links) expect(link).toHaveAttribute('href', '#contact')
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
    const nav = within(screen.getByRole('navigation', { name: 'Main' }))
    expect(nav.getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'true')
    expect(nav.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current')
  })
})

describe('Phone menu', () => {
  const button = () => screen.getByRole('button', { name: /menu/i })
  const panel = () => screen.queryByRole('navigation', { name: 'Sections' })

  it('starts closed', () => {
    render(<Header />)
    expect(button()).toHaveAccessibleName('Open menu')
    expect(button()).toHaveAttribute('aria-expanded', 'false')
    expect(panel()).toBeNull()
  })

  it('opens a panel with the five sections and closes on a second press', () => {
    render(<Header />)
    fireEvent.click(button())
    expect(button()).toHaveAccessibleName('Close menu')
    expect(button()).toHaveAttribute('aria-expanded', 'true')
    expect(button()).toHaveAttribute('aria-controls', panel().id)
    expect(within(panel()).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '#about',
      '#projects',
      '#experience',
      '#skills',
      '#contact',
    ])
    fireEvent.click(button())
    expect(panel()).toBeNull()
  })

  it('closes when a section is chosen', () => {
    render(<Header />)
    fireEvent.click(button())
    fireEvent.click(within(panel()).getByRole('link', { name: 'Projects' }))
    expect(panel()).toBeNull()
    expect(button()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes on Escape and gives focus back to the button', () => {
    render(<Header />)
    fireEvent.click(button())
    fireEvent.keyDown(within(panel()).getByRole('link', { name: 'Skills' }), { key: 'Escape' })
    expect(panel()).toBeNull()
    expect(button()).toHaveFocus()
  })
})
