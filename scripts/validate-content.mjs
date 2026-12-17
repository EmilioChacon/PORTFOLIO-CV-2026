#!/usr/bin/env node
// Content validator. Runs before every build (npm "prebuild"), so invalid content never ships.
// Rules come from docs/sdlc/001-portfolio-relaunch/spec.md §6.
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const FACETS = ['csm', 'fde']
const SECTIONS = ['pillars', 'projects', 'experience', 'skillsEducation', 'contact']
const INTERNAL_LINKS = ['/', '/fde/']
const ASSET_PATH = /^\/[\w./-]+\.(png|jpe?g|webp|avif|svg)$/i

const BLOCKED_TERMS = ['vulnerab', 'exploit', 'breach', 'pentest', 'penetration test', 'cve-', 'security incident', 'security issue']
const AVAILABILITY_PHRASES = ['open to work', 'available for', 'ready for interviews']
const CONTACT_PATTERN = /tel:|mailto:|\.pdf\b/i
const PLACEHOLDER_PATTERN = /\bX%|\bTODO\b|\bTBD\b|lorem/i
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

const KEYWORDS = {
  csm: ['technical customer success manager', 'onboarding', 'implementation', 'api'],
  fde: ['integration', 'rest', 'webhook', 'typescript', 'ai'],
}

function* walkStrings(value, path) {
  if (typeof value === 'string') {
    yield [path, value]
  } else if (Array.isArray(value)) {
    for (const [i, item] of value.entries()) yield* walkStrings(item, `${path}[${i}]`)
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) yield* walkStrings(item, `${path}.${key}`)
  }
}

function isTimeZone(value) {
  if (typeof value !== 'string') return false
  try {
    new Intl.DateTimeFormat('en', { timeZone: value })
    return true
  } catch {
    return false
  }
}

function check(errors, condition, message) {
  if (!condition) errors.push(message)
}

function checkStructure(bundle, errors) {
  const { profile, facets, experience, employers, projects, skills, metrics } = bundle
  check(errors, profile?.name, 'profile.name is required')
  check(errors, profile?.links?.linkedin && profile?.links?.github, 'profile.links.linkedin and profile.links.github are required')
  check(errors, profile?.now?.role && profile?.now?.company && profile?.now?.since, 'profile.now needs role, company and since')
  check(errors, isTimeZone(profile?.timeZone), `profile.timeZone "${profile?.timeZone}" is not a time zone Intl accepts`)
  check(errors, Array.isArray(profile?.facts) && profile.facts.length > 0, 'profile.facts needs at least one fact')

  const projectIds = new Set((projects ?? []).map((p) => p.id))
  const metricIds = new Set((metrics ?? []).map((m) => m.id))

  for (const id of FACETS) {
    const f = facets?.[id]
    if (!f) {
      errors.push(`facets.${id} is missing`)
      continue
    }
    for (const field of ['headline', 'lead']) check(errors, f[field], `facets.${id}.${field} is required`)
    check(errors, f.meta?.title && f.meta?.description && f.meta?.path, `facets.${id}.meta needs title, description and path`)
    for (const s of f.sections ?? []) check(errors, SECTIONS.includes(s), `facets.${id}.sections: unknown section "${s}"`)
    for (const p of f.projectIds ?? []) check(errors, projectIds.has(p), `facets.${id}.projectIds: unknown project "${p}"`)
    for (const g of f.skillGroups ?? []) check(errors, skills?.[g], `facets.${id}.skillGroups: unknown skill group "${g}"`)
    for (const m of f.metricIds ?? []) check(errors, metricIds.has(m), `facets.${id}.metricIds: unknown metric "${m}"`)
    for (const l of f.profileLinks ?? []) check(errors, profile?.links?.[l], `facets.${id}.profileLinks: unknown profile link "${l}"`)
  }

  for (const [i, e] of (experience ?? []).entries()) {
    check(errors, e.company && e.role && e.start && Array.isArray(e.bullets), `experience[${i}] needs company, role, start and bullets`)
    for (const bullet of [...(e.bullets ?? []), ...(e.fdeBullets ?? [])]) {
      if (typeof bullet === 'string') continue
      check(errors, metricIds.has(bullet?.metric), `experience[${i}]: bullet points to unknown metric "${bullet?.metric}"`)
    }
  }

  const employerIds = new Set((employers ?? []).map((employer) => employer.id))
  for (const [i, employer] of (employers ?? []).entries()) {
    check(errors, employer.id && employer.name && employer.mode && employer.about, `employers[${i}] needs id, name, mode and about`)
  }
  for (const group of new Set((experience ?? []).map((e) => e.group).filter(Boolean))) {
    check(errors, employerIds.has(group), `experience: group "${group}" has no entry in employers.json`)
  }

  for (const [i, m] of (metrics ?? []).entries()) {
    const approved = typeof m.approved === 'string' && ISO_DATE.test(m.approved) && !Number.isNaN(Date.parse(m.approved))
    check(errors, approved, `metric "${m.id ?? i}" has no valid approved date (YYYY-MM-DD): ask Emilio before publishing it`)
  }
}

function checkStrings(bundle, blockedNames, errors) {
  const names = blockedNames.map((n) => n.trim().toLowerCase()).filter(Boolean)
  for (const [path, value] of walkStrings(bundle, 'content')) {
    const lower = value.toLowerCase()
    for (const term of BLOCKED_TERMS) if (lower.includes(term)) errors.push(`${path}: blocked term "${term}"`)
    for (const phrase of AVAILABILITY_PHRASES) if (lower.includes(phrase)) errors.push(`${path}: availability phrase "${phrase}"`)
    if (names.some((n) => lower.includes(n))) errors.push(`${path}: blocked name found`)
    if (CONTACT_PATTERN.test(value)) errors.push(`${path}: phone, email or PDF link is not allowed`)
    if (PLACEHOLDER_PATTERN.test(value)) errors.push(`${path}: placeholder text`)
    if (value.startsWith('/') && !INTERNAL_LINKS.includes(value) && !ASSET_PATH.test(value)) {
      errors.push(`${path}: internal link "${value}" must be one of ${INTERNAL_LINKS.join(', ')} or an image in public/`)
    }
  }
}

export function facetText(bundle, facetId) {
  const f = bundle.facets?.[facetId] ?? {}
  const projects = (bundle.projects ?? []).filter((p) => (f.projectIds ?? []).includes(p.id))
  const skillGroups = (f.skillGroups ?? []).map((g) => bundle.skills?.[g])
  return JSON.stringify([f, projects, skillGroups, bundle.experience, bundle.education]).toLowerCase()
}

function checkKeywords(bundle, errors) {
  for (const [facetId, keywords] of Object.entries(KEYWORDS)) {
    const text = facetText(bundle, facetId)
    for (const k of keywords) if (!text.includes(k)) errors.push(`facets.${facetId}: missing keyword "${k}"`)
  }
}

export function validateContent(bundle, blockedNames = []) {
  const errors = []
  checkStructure(bundle, errors)
  checkStrings(bundle, blockedNames, errors)
  checkKeywords(bundle, errors)
  return errors
}

function loadJson(name) {
  return JSON.parse(readFileSync(new URL(`../src/content/${name}.json`, import.meta.url), 'utf8'))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const bundle = Object.fromEntries(
    ['profile', 'facets', 'experience', 'employers', 'projects', 'skills', 'education', 'metrics'].map((n) => [n, loadJson(n)]),
  )
  const localBlocklist = new URL('../src/content/blocklist.local.json', import.meta.url)
  const blockedNames = existsSync(localBlocklist) ? JSON.parse(readFileSync(localBlocklist, 'utf8')).names ?? [] : []
  const errors = validateContent(bundle, blockedNames)
  if (errors.length) {
    console.error(`Content validation failed (${errors.length}):\n- ${errors.join('\n- ')}`)
    process.exit(1)
  }
  console.log('content OK')
}
