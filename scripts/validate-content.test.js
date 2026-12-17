// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { validateContent, facetText } from './validate-content.mjs'
import profile from '../src/content/profile.json'
import facets from '../src/content/facets.json'
import experience from '../src/content/experience.json'
import employers from '../src/content/employers.json'
import projects from '../src/content/projects.json'
import skills from '../src/content/skills.json'
import education from '../src/content/education.json'
import metrics from '../src/content/metrics.json'

function facet(path, extra = {}) {
  return {
    meta: { title: 'T', description: 'D', path },
    eyebrow: 'E',
    headline: 'H',
    lead: 'L',
    chips: [],
    pillars: [],
    sections: ['contact'],
    projectIds: [],
    skillGroups: [],
    metricIds: [],
    ...extra,
  }
}

function validFixture() {
  return {
    profile: {
      name: 'Emilio',
      location: 'Madrid, Spain',
      workMode: 'Remote (EMEA)',
      languages: ['English (C1)'],
      links: { linkedin: 'https://www.linkedin.com/in/x/', github: 'https://github.com/x' },
      now: { role: 'IT Customer Success Manager', company: 'Acme', since: 'Nov 2026' },
      timeZone: 'Europe/Madrid',
      facts: [{ label: 'Based in', value: 'Madrid, Spain' }],
    },
    facets: {
      csm: facet('/', {
        eyebrow: 'Technical Customer Success Manager',
        lead: 'Onboarding and implementation of API integrations.',
        profileLinks: ['linkedin', 'github'],
        crossLink: { text: 'Looking for the other profile?', label: 'See it', href: '/fde/' },
      }),
      fde: facet('/fde/', {
        lead: 'REST and webhook integration work in TypeScript, plus AI workflows.',
        projectIds: ['p1'],
        sections: ['projects', 'contact'],
        profileLinks: ['github'],
        crossLink: { text: 'Looking for the other profile?', label: 'See it', href: '/' },
      }),
    },
    experience: [{ id: 'e1', group: 'acme', company: 'Acme', role: 'CSM', start: 'Nov 2026', bullets: ['Did things.'] }],
    employers: [{ id: 'acme', name: 'Acme', mode: 'Remote', about: 'Makes things.' }],
    projects: [{ id: 'p1', title: 'P1', summary: 'S', tags: [], link: 'https://github.com/x/p1' }],
    skills: { core: { label: 'Core', items: ['SQL'] } },
    education: { education: [], certifications: [], languages: [] },
    metrics: [{ id: 'm1', text: '+15 operators', approved: '2026-12-15' }],
  }
}

describe('validateContent', () => {
  it('accepts a valid bundle', () => {
    expect(validateContent(validFixture())).toEqual([])
  })

  it('rejects a group with no employer', () => {
    const b = validFixture()
    b.experience[0].group = 'other'
    expect(validateContent(b).join('\n')).toMatch(/group "other" has no entry in employers/)
  })

  it('rejects an employer without name, mode or about', () => {
    const b = validFixture()
    delete b.employers[0].about
    expect(validateContent(b).join('\n')).toMatch(/employers\[0\] needs id, name, mode and about/)
  })

  it('rejects a metric without an approved date', () => {
    const b = validFixture()
    delete b.metrics[0].approved
    const errors = validateContent(b)
    expect(errors.join('\n')).toMatch(/metric.*m1/)
  })

  it('rejects a metric whose approved value is not a date', () => {
    const b = validFixture()
    b.metrics[0].approved = 'soon'
    expect(validateContent(b)).not.toEqual([])
  })

  it('rejects security-incident vocabulary anywhere in the content', () => {
    const b = validFixture()
    b.experience[0].bullets.push('Fixed a vulnerability')
    expect(validateContent(b).join('\n')).toMatch(/vulnerab/)
  })

  it('rejects a blocked name without printing the name', () => {
    const b = validFixture()
    b.experience[0].bullets.push('Onboarded acme storage last week')
    const errors = validateContent(b, ['Acme Storage'])
    expect(errors).toHaveLength(1)
    expect(errors[0].toLowerCase()).not.toContain('acme')
  })

  it.each(['mailto:x@y.z', 'tel:+34600000000', 'cv.pdf'])('rejects contact or CV link %s', (value) => {
    const b = validFixture()
    b.profile.extra = value
    expect(validateContent(b)).not.toEqual([])
  })

  it('rejects availability announcements', () => {
    const b = validFixture()
    b.facets.csm.lead = 'Open to work in Europe'
    expect(validateContent(b)).not.toEqual([])
  })

  it.each(['X% faster onboarding', 'TODO write this'])('rejects placeholder "%s"', (value) => {
    const b = validFixture()
    b.facets.csm.chips.push(value)
    expect(validateContent(b)).not.toEqual([])
  })

  it('rejects a reference to a project that does not exist', () => {
    const b = validFixture()
    b.facets.fde.projectIds = ['nope']
    expect(validateContent(b).join('\n')).toContain('nope')
  })

  it('rejects an internal link without a trailing slash, accepts known pages and anchors', () => {
    const bad = validFixture()
    bad.facets.csm.crossLink.href = '/fde'
    expect(validateContent(bad)).not.toEqual([])

    const good = validFixture()
    good.facets.csm.crossLink.href = '#contact'
    expect(validateContent(good)).toEqual([])
  })

  it('rejects a link to /csm/, which now redirects to the home page', () => {
    const b = validFixture()
    b.facets.fde.crossLink.href = '/csm/'
    expect(validateContent(b)).not.toEqual([])
  })

  it('rejects an unknown time zone', () => {
    const b = validFixture()
    b.profile.timeZone = 'Mars/Base'
    expect(validateContent(b).join('\n')).toContain('timeZone')
  })

  it('rejects an empty facts strip', () => {
    const b = validFixture()
    b.profile.facts = []
    expect(validateContent(b).join('\n')).toContain('facts')
  })

  it('rejects a profile link id that profile.links lacks', () => {
    const b = validFixture()
    b.facets.fde.profileLinks = ['twitter']
    expect(validateContent(b).join('\n')).toContain('twitter')
  })

  it('accepts an image path in public/, such as the profile photo', () => {
    const b = validFixture()
    b.profile.photo = '/photo.jpg'
    expect(validateContent(b)).toEqual([])
  })

  it('rejects a track page that lacks one of its keywords', () => {
    const b = validFixture()
    b.facets.csm.lead = 'Implementation of API integrations.'
    expect(validateContent(b).join('\n')).toMatch(/csm.*onboarding/)
  })

  it('rejects an experience bullet that points to an unknown metric', () => {
    const b = validFixture()
    b.experience[0].bullets.push({ metric: 'ghost' })
    expect(validateContent(b).join('\n')).toContain('ghost')
  })

  it('accepts an experience bullet that points to an approved metric', () => {
    const b = validFixture()
    b.experience[0].bullets.push({ metric: 'm1' })
    expect(validateContent(b)).toEqual([])
  })

  it('accepts the real content', () => {
    const real = { profile, facets, experience, employers, projects, skills, education, metrics }
    expect(validateContent(real)).toEqual([])
  })
})

describe('facetText', () => {
  it('includes the facet copy and its resolved projects, in lower case', () => {
    const text = facetText(validFixture(), 'fde')
    expect(text).toContain('webhook')
    expect(text).toContain('p1')
    expect(text).toBe(text.toLowerCase())
  })
})
