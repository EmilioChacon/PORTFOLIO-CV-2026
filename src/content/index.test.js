import { describe, it, expect } from 'vitest'
import { getFacet, bulletsFor, content } from './index.js'

describe('getFacet', () => {
  it('resolves the projects of a facet in the order of projectIds', () => {
    expect(getFacet('fde').projects.map((p) => p.id)).toEqual(['mi-diario-financiero', 'airportops', 'this-portfolio'])
  })

  it('resolves skill groups to labelled lists', () => {
    const [first] = getFacet('csm').skillGroups
    expect(first.label).toBe('Customer success')
    expect(first.items).toContain('Customer onboarding')
  })

  it('resolves approved metrics by id', () => {
    expect(getFacet('csm').metrics.map((m) => m.id)).toEqual(['portfolio-size'])
  })

  it('throws on an unknown facet', () => {
    expect(() => getFacet('nope')).toThrow(/nope/)
  })
})

describe('bulletsFor', () => {
  const dev = content.experience.find((e) => e.id === 'kinnovis-dev')

  it('replaces metric references with the approved metric text', () => {
    expect(bulletsFor(dev, 'csm')).toContain(content.metrics.find((m) => m.id === 'diagnosis-time').text)
  })

  it('uses fdeBullets on the fde facet when they exist', () => {
    expect(bulletsFor(dev, 'fde')[0]).toMatch(/^Built billing/)
    expect(bulletsFor(dev, 'csm')[0]).toMatch(/^Handled onboarding/)
  })
})
