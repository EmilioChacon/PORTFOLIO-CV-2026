// Single entry point to the site content. All copy lives in the JSON files next to this one.
import profile from './profile.json'
import facets from './facets.json'
import experience from './experience.json'
import employers from './employers.json'
import projects from './projects.json'
import skills from './skills.json'
import education from './education.json'
import metrics from './metrics.json'

export const content = { profile, facets, experience, employers, projects, skills, education, metrics }

const byId = (list) => Object.fromEntries(list.map((item) => [item.id, item]))
const projectsById = byId(projects)
const metricsById = byId(metrics)

export function getFacet(id) {
  const facet = facets[id]
  if (!facet) throw new Error(`Unknown facet "${id}"`)
  return {
    ...facet,
    id,
    projects: facet.projectIds.map((p) => projectsById[p]),
    skillGroups: facet.skillGroups.map((g) => skills[g]),
    metrics: facet.metricIds.map((m) => metricsById[m]),
  }
}

export function bulletsFor(entry, facetId) {
  const bullets = facetId === 'fde' && entry.fdeBullets ? entry.fdeBullets : entry.bullets
  return bullets.map((b) => (typeof b === 'string' ? b : metricsById[b.metric].text))
}
