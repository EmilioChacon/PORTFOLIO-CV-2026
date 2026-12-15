import { getFacet } from './content/index.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import FacetDoors from './components/FacetDoors.jsx'
import NowBefore from './components/NowBefore.jsx'
import Pillars from './components/Pillars.jsx'
import ProjectIndex from './components/ProjectIndex.jsx'
import Experience from './components/Experience.jsx'
import SkillsEducation from './components/SkillsEducation.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const SECTIONS = {
  doors: FacetDoors,
  nowBefore: NowBefore,
  pillars: Pillars,
  projects: ProjectIndex,
  experience: Experience,
  skillsEducation: SkillsEducation,
  contact: Contact,
}

export default function App({ facet }) {
  const view = getFacet(facet)
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-md focus:bg-olive focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <Header facet={facet} />
      <main id="main">
        <Hero view={view} />
        {view.sections.map((key) => {
          const SectionComponent = SECTIONS[key]
          return <SectionComponent key={key} view={view} />
        })}
      </main>
      <Footer />
    </>
  )
}
