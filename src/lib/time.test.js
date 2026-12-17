// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { formatTime, timeDifference } from './time.js'

const AT = new Date('2026-12-16T06:14:00Z')
const MADRID = 'Europe/Madrid'

describe('formatTime', () => {
  it('formats Madrid time as 24-hour HH:MM', () => {
    expect(formatTime(MADRID, AT)).toBe('07:14')
  })
})

describe('timeDifference', () => {
  it('says so when the visitor is in the same zone', () => {
    expect(timeDifference(MADRID, MADRID, AT)).toBe('same time zone as you')
  })

  it('counts whole hours for New York', () => {
    expect(timeDifference(MADRID, 'America/New_York', AT)).toBe('6 h ahead of you (01:14 your time)')
  })

  it('counts minutes for a half-hour zone (India)', () => {
    expect(timeDifference(MADRID, 'Asia/Kolkata', AT)).toBe('4 h 30 min behind you (11:44 your time)')
  })

  it('works for a visitor whose browser reports UTC', () => {
    expect(timeDifference(MADRID, 'UTC', AT)).toBe('1 h ahead of you (06:14 your time)')
  })

  it('shows the visitor their own time when they are still on the previous day', () => {
    expect(timeDifference(MADRID, 'America/Los_Angeles', AT)).toBe('9 h ahead of you (22:14 your time)')
  })

  it('handles the weeks when the US and Europe change clocks on different dates', () => {
    expect(timeDifference(MADRID, 'America/New_York', new Date('2027-03-20T12:00:00Z'))).toBe(
      '5 h ahead of you (08:00 your time)',
    )
  })

  it('throws on an unknown zone', () => {
    expect(() => timeDifference(MADRID, 'Not/AZone', AT)).toThrow(RangeError)
  })
})
