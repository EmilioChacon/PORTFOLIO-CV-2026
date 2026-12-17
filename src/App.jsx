import { useEffect } from 'react'
import { getFacet } from './content/index.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Pillars from './components/Pillars.jsx'
import ProjectIndex from './components/ProjectIndex.jsx'
import Experience from './components/Experience.jsx'
import SkillsEducation from './components/SkillsEducation.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const SECTIONS = {
  pillars: Pillars,
  projects: ProjectIndex,
  experience: Experience,
  skillsEducation: SkillsEducation,
  contact: Contact,
}

// The browser looks for a URL anchor (/#contact) before React has drawn the sections,
// so after the first render scroll to it ourselves.
function scrollToUrlAnchor() {
  let id
  try {
    id = decodeURIComponent(window.location.hash.slice(1))
  } catch {
    return
  }
  if (id) document.getElementById(id)?.scrollIntoView()
}

export default function App({ facet }) {
  const view = getFacet(facet)
  useEffect(scrollToUrlAnchor, [])
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-md focus:bg-olive focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero view={view} />
        {view.sections.map((key) => {
          const SectionComponent = SECTIONS[key]
          return <SectionComponent key={key} view={view} />
        })}
      </main>
      <Footer view={view} />
    </>
  )
}
