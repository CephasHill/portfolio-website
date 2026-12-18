export default function ProjectCard({ project }) {
  const tools = project.tools || []
  const shownTools = tools.slice(0, 3)
  const remainingTools = tools.length - shownTools.length

  return (
    <article className="project-card">
      <a className="project-card-link" href={`/projects/${project.slug}`}>
        {project.thumbnail ? (
          <div className="project-preview">
            <img src={project.thumbnail.src} alt={project.thumbnail.alt} loading="lazy" />
            <span className="project-preview-label">View project <span aria-hidden="true">↗</span></span>
          </div>
        ) : (
          <div className="project-preview project-preview-empty">
            <span>No preview image</span>
          </div>
        )}
        <div className="project-card-content">
          <div className="project-card-topline">
            <span>{project.type}</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.category}</p>
          {shownTools.length > 0 && (
            <ul className="project-card-tools" aria-label="Project tools">
              {shownTools.map((tool) => <li key={tool}>{tool}</li>)}
              {remainingTools > 0 && <li className="project-card-tools-more">+{remainingTools}</li>}
            </ul>
          )}
        </div>
      </a>
    </article>
  )
}
