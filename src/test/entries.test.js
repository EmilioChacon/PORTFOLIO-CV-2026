// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { JSDOM } from 'jsdom'
import facets from '../content/facets.json'

const SITE = 'https://emiliochacon.dev'
const ENTRIES = [
  { facet: 'csm', file: 'index.html' },
  { facet: 'fde', file: 'fde/index.html' },
]

function load(file) {
  const html = readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8')
  return { html, doc: new JSDOM(html).window.document }
}

describe.each(ENTRIES)('$file entry', ({ facet, file }) => {
  const { html, doc } = load(file)
  const meta = facets[facet].meta
  const attr = (selector, name) => doc.querySelector(selector)?.getAttribute(name)

  it('declares English and its facet on <html>', () => {
    expect(attr('html', 'lang')).toBe('en')
    expect(attr('html', 'data-facet')).toBe(facet)
  })

  it('has the static title and description from facets.json', () => {
    expect(doc.querySelector('title')?.textContent).toBe(meta.title)
    expect(attr('meta[name="description"]', 'content')).toBe(meta.description)
  })

  it('has Open Graph tags and a canonical URL for link previews', () => {
    expect(attr('meta[property="og:title"]', 'content')).toBe(meta.title)
    expect(attr('meta[property="og:description"]', 'content')).toBe(meta.description)
    expect(attr('meta[property="og:image"]', 'content')).toBe(`${SITE}/og/${facet}.png`)
    expect(attr('meta[property="og:url"]', 'content')).toBe(`${SITE}${meta.path}`)
    expect(attr('link[rel="canonical"]', 'href')).toBe(`${SITE}${meta.path}`)
  })

  it('uses the white page background as its theme color', () => {
    expect(attr('meta[name="theme-color"]', 'content')).toBe('#FFFFFF')
  })

  it('holds the hidden static Netlify form with the same fields as the React form', () => {
    const form = doc.querySelector('form[name="contact"]')
    expect(form).not.toBeNull()
    expect(form.getAttribute('data-netlify')).toBe('true')
    expect(form.getAttribute('netlify-honeypot')).toBe('bot-field')
    expect(form.hasAttribute('hidden')).toBe(true)
    const names = [...form.querySelectorAll('[name]')].map((el) => el.getAttribute('name')).sort()
    expect(names).toEqual(['bot-field', 'company', 'email', 'message', 'name'])
  })

  it('contains no phone, email or PDF links', () => {
    expect(html).not.toMatch(/tel:|mailto:|\.pdf/i)
  })
})

describe('pages', () => {
  it('no longer has a /csm/ entry (the CSM profile is the home page)', () => {
    expect(existsSync(new URL('../../csm/index.html', import.meta.url))).toBe(false)
  })
})

describe('favicon', () => {
  it("is the site's own olive monogram, not the Vite template logo", () => {
    const svg = readFileSync(new URL('../../public/favicon.svg', import.meta.url), 'utf8').toLowerCase()
    expect(svg).toContain('#4f5940')
    expect(svg).not.toContain('#863bff')
  })
})
