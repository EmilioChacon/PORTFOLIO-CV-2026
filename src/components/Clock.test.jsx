import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, render } from '@testing-library/react'
import Clock from './Clock.jsx'

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-12-16T06:14:00Z'))
})

afterEach(() => vi.useRealTimers())

describe('Clock', () => {
  it('shows Madrid time and the difference with the visitor', () => {
    const { container } = render(<Clock getVisitorZone={() => 'America/New_York'} />)
    expect(container.textContent).toBe("It's 07:14 in Madrid · 6 h ahead of you (01:14 your time)")
  })

  it('shows only Madrid time when the visitor zone is unknown', () => {
    const unknown = render(<Clock getVisitorZone={() => 'Not/AZone'} />)
    expect(unknown.container.textContent).toBe("It's 07:14 in Madrid")
    unknown.unmount()

    const failing = render(
      <Clock
        getVisitorZone={() => {
          throw new Error('no Intl')
        }}
      />,
    )
    expect(failing.container.textContent).toBe("It's 07:14 in Madrid")
  })

  it('updates on its own', () => {
    const { container } = render(<Clock getVisitorZone={() => 'Europe/Madrid'} />)
    act(() => vi.advanceTimersByTime(60_000))
    expect(container.textContent).toContain('07:15')
  })

  it('is not a live region', () => {
    const { container } = render(<Clock getVisitorZone={() => 'America/New_York'} />)
    expect(container.querySelector('[aria-live]')).toBeNull()
  })
})
