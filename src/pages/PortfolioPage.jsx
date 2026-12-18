import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import PageShell from '../components/PageShell'

const projectTypes = ['All', 'VFX / TD', 'Game Programming', 'Training Videos', '2D Animation', 'Software']

export default function PortfolioPage({ projects }) {
  const projectCounts = projects.reduce((counts, project) => {
    counts[project.type] = (counts[project.type] || 0) + 1
    return counts
  }, {})
  const availableTypes = projectTypes.filter((type) => type === 'All' || projectCounts[type] > 0)
  const allCount = projects.length

  const [activeType, setActiveType] = useState(() => {
    const requestedType = new URLSearchParams(window.location.search).get('discipline')
    return availableTypes.includes(requestedType) ? requestedType : 'All'
  })
  const visibleProjects = activeType === 'All' ? projects : projects.filter((project) => project.type === activeType)

  function selectType(type) {
    setActiveType(type)
    if (type === 'All') {
      window.history.replaceState(null, '', '/portfolio')
      return
    }

    const query = new URLSearchParams({ discipline: type })
    window.history.replaceState(null, '', `/portfolio?${query.toString()}`)
  }

  return (
    <PageShell eyebrow="03 / Portfolio" title="Portfolio">
      <section className="section portfolio-section" aria-labelledby="portfolio-heading">
        <div className="section-heading section-heading-row">
          <div><p className="section-number">BROWSE BY DISCIPLINE</p><h2 id="portfolio-heading">All projects</h2></div>
          <span className="section-aside">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <nav className="project-filters" aria-label="Filter projects by type">
          {availableTypes.map((type) => {
            const count = type === 'All' ? allCount : projectCounts[type]
            return <button key={type} className={activeType === type ? 'active' : ''} type="button" aria-pressed={activeType === type} onClick={() => selectType(type)}>{type} ({count})</button>
          })}
        </nav>
        {visibleProjects.length > 0 ? <div className="project-grid">{visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <p>No projects in this category yet.</p>}
      </section>
    </PageShell>
  )
}
