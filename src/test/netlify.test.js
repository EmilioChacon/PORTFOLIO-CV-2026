// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'

const toml = readFileSync(new URL('../../netlify.toml', import.meta.url), 'utf8')

describe('netlify.toml', () => {
  it.each(['/csm/', '/csm', '/csm/*'])('redirects %s to the home page for good (301)', (from) => {
    const escaped = from.replace(/[/*]/g, '\\$&')
    expect(toml).toMatch(new RegExp(`from = "${escaped}"\\s*\\n\\s*to = "/"\\s*\\n\\s*status = 301`))
  })
})
