// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { groupRoles, roleLength, spanOf } from './experience.js'

const TODAY = new Date('2026-12-16T12:00:00Z')

describe('roleLength', () => {
  it.each([
    ['Mar 2026', 'Mar 2026', '1 month'],
    ['Jul 2026', 'Oct 2026', '4 months'],
    ['Jan 2024', 'Dec 2025', '2 yrs'],
    ['May 2023', 'May 2024', '1 yr 1 month'],
    ['Jun 2024', 'Mar 2026', '1 yr 10 months'],
    ['Nov 2026', undefined, '2 months'],
  ])('from %s to %s is %s', (start, end, expected) => {
    expect(roleLength(start, end, TODAY)).toBe(expected)
  })
})

describe('groupRoles', () => {
  it('groups only consecutive entries with the same group', () => {
    const groups = groupRoles([{ id: 'a', group: 'x' }, { id: 'b', group: 'x' }, { id: 'c' }, { id: 'd', group: 'x' }])
    expect(groups.map((g) => g.map((e) => e.id))).toEqual([['a', 'b'], ['c'], ['d']])
  })
})

describe('spanOf', () => {
  it('is the dates of a single role', () => {
    expect(spanOf([{ start: 'Mar 2026', end: 'Jun 2026' }])).toEqual({ start: 'Mar 2026', end: 'Jun 2026' })
  })

  it('runs from the earliest start to the latest end', () => {
    const roles = [
      { start: 'Nov 2025', end: 'Feb 2026' },
      { start: 'Jul 2024', end: 'Oct 2025' },
    ]
    expect(spanOf(roles)).toEqual({ start: 'Jul 2024', end: 'Feb 2026' })
  })

  it('has no end while a role is current', () => {
    const roles = [{ start: 'Nov 2026' }, { start: 'Jul 2026', end: 'Oct 2026' }]
    expect(spanOf(roles)).toEqual({ start: 'Jul 2026', end: undefined })
  })
})
