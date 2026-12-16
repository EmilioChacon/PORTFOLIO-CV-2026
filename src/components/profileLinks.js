import { content } from '../content/index.js'
import { GitHubIcon, LinkedInIcon } from './icons.jsx'

const PROFILES = {
  linkedin: { label: 'LinkedIn', Icon: LinkedInIcon },
  github: { label: 'GitHub', Icon: GitHubIcon },
}

// The external profiles a page may link to, in the order facets.json lists them.
export function profileLinksFor(view) {
  return view.profileLinks.map((id) => ({ id, href: content.profile.links[id], ...PROFILES[id] }))
}
