import { useState } from 'react'
import MediaLightbox from '../components/MediaLightbox'
import { SiteFooter, SiteHeader } from '../components/PageShell'
import { projects as projectCatalog } from '../data/projects'

function renderDescription(paragraph) {
  const labeledParagraph = paragraph.match(/^([^:\n]{1,42}:)\s+([\s\S]*)$/)
  if (!labeledParagraph) return paragraph

  return <><strong className="project-description-label">{labeledParagraph[1]}</strong> {labeledParagraph[2]}</>
}

function groupRemainingMedia(mediaItems) {
  const groups = []
  let index = 0

  while (index < mediaItems.length) {
    const mediaIndex = index + 1
    if (mediaItems[index].type === 'image') {
      const stills = []
      while (index < mediaItems.length && mediaItems[index].type === 'image') {
        stills.push({ item: mediaItems[index], mediaIndex: index + 1 })
        index += 1
      }
      groups.push({ type: 'stills', items: stills })
    } else {
      groups.push({ type: 'media', item: mediaItems[index], mediaIndex })
      index += 1
    }
  }

  return groups
}

function StillImage({ item, imageIndex, onInspect, hero = false }) {
  return (
    <button
      className={`project-still-button${hero ? ' project-still-button-hero' : ''}`}
      type="button"
      onClick={() => onInspect(imageIndex)}
      aria-label={`Inspect image: ${item.caption || item.alt}`}
    >
      <img src={item.src} alt={item.alt} loading={hero ? 'eager' : 'lazy'} />
      <span className="project-still-inspect">Inspect <span aria-hidden="true">→</span></span>
    </button>
  )
}

function MediaContent({ item }) {
  if (item.type === 'embed') {
    return <iframe src={item.src} title={item.alt} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
  }

  return (
    <video
      autoPlay={item.autoPlay}
      controls
      loop={item.loop}
      muted={item.autoPlay}
      playsInline
      poster={item.poster}
      preload="metadata"
      aria-label={item.alt}
    >
      <source src={item.src} type="video/mp4" />Your browser does not support the video tag.
    </video>
  )
}

export default function ProjectDetailPage({ project }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const publishedProjects = projectCatalog.filter((item) => item.published)
  const mediaItems = project?.media || []
  const lightboxImages = mediaItems.flatMap((item) => item.type === 'image' ? [item] : [])
  const imageIndexByMediaIndex = new Map()
  let imageIndex = 0
  mediaItems.forEach((item, mediaIndex) => {
    if (item.type === 'image') {
      imageIndexByMediaIndex.set(mediaIndex, imageIndex)
      imageIndex += 1
    }
  })

  if (!project) {
    return (
      <>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        <main id="main-content" className="section">
          <h1>Project not found</h1>
          <p>This project is missing or unpublished. Make sure published is true in the project data.</p>
          <a className="text-link" href="/portfolio">Back to portfolio</a>
        </main>
        <SiteFooter />
      </>
    )
  }

  const currentProjectIndex = publishedProjects.findIndex((item) => item.slug === project.slug)
  const previousProject = publishedProjects.length > 1
    ? publishedProjects[(currentProjectIndex - 1 + publishedProjects.length) % publishedProjects.length]
    : null
  const nextProject = publishedProjects.length > 1
    ? publishedProjects[(currentProjectIndex + 1) % publishedProjects.length]
    : null
  const remainingMedia = groupRemainingMedia(mediaItems.slice(1))
  const credits = Array.isArray(project.credits) ? project.credits : []

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" className="section project-page">
        <div className="project-back">
          <a className="text-link" href="/portfolio"><span aria-hidden="true">←</span> Back to portfolio</a>
          <p className="section-number">PORTFOLIO / {project.type} / {project.year}</p>
        </div>
        <h1>{project.title}</h1>
        <p className="project-meta"><span>{project.year}</span><span aria-hidden="true">•</span><span>{project.category}</span><span aria-hidden="true">•</span><span>{project.role}</span></p>

        {mediaItems[0] && (
          <figure className={`project-media-frame project-media-hero${mediaItems[0].type === 'image' ? ' project-media-hero-still' : ''}`}>
            {mediaItems[0].type === 'image' ? (
              <StillImage item={mediaItems[0]} imageIndex={imageIndexByMediaIndex.get(0)} onInspect={setLightboxIndex} hero />
            ) : <MediaContent item={mediaItems[0]} />}
            {mediaItems[0].caption && <figcaption><span className="media-index">01</span><span>{mediaItems[0].caption}</span></figcaption>}
          </figure>
        )}

        <div className="project-overview">
          <div className="project-description">
            <p className="section-number">ABOUT THE PROJECT</p>
            {(project.description || '').split('\n\n').filter(Boolean).map((paragraph) => (
              <p key={paragraph}>{renderDescription(paragraph)}</p>
            ))}
          </div>
          <section aria-labelledby="tools-heading" className="project-tools">
            <p className="section-number">SOFTWARE</p>
            <h2 id="tools-heading">Tools</h2>
            <ul className="tag-list">{(project.tools || []).map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </section>
        </div>

        {remainingMedia.length > 0 && (
          <section aria-labelledby="media-heading" className="project-media-section">
            <div className="media-heading">
              <div><p className="section-number">PROJECT MEDIA</p><h2 id="media-heading">Breakdown</h2></div>
              <p className="media-heading-note">Finals, breakdowns &amp; process</p>
            </div>
            <div className="media-feed">
              {remainingMedia.map((group, groupIndex) => group.type === 'stills' ? (
                <div className="project-still-grid" key={`stills-${groupIndex}`}>
                  {group.items.map(({ item, mediaIndex: itemMediaIndex }) => (
                    <figure className="project-media-frame project-media-still" key={`${item.type}-${item.src}`}>
                      <StillImage item={item} imageIndex={imageIndexByMediaIndex.get(itemMediaIndex)} onInspect={setLightboxIndex} />
                      {item.caption && <figcaption><span className="media-index">{String(itemMediaIndex + 1).padStart(2, '0')}</span><span>{item.caption}</span></figcaption>}
                    </figure>
                  ))}
                </div>
              ) : (
                <figure className={`project-media-frame project-media-wide ${group.item.type === 'embed' ? 'project-media-video' : ''}`} key={`${group.item.type}-${group.item.src}`}>
                  <MediaContent item={group.item} />
                  {group.item.caption && <figcaption><span className="media-index">{String(group.mediaIndex + 1).padStart(2, '0')}</span><span>{group.item.caption}</span></figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {credits.length > 0 && (
          <section aria-labelledby="credits-heading" className="project-credits-section">
            <h2 id="credits-heading">Credits</h2>
            <ul className="project-credits-list">
              {credits.map((credit) => (
                <li key={`${credit.label}-${credit.name}`}>
                  <span>{credit.label}</span>
                  <strong>{credit.url ? <a href={credit.url} target="_blank" rel="noreferrer">{credit.name}</a> : credit.name}</strong>
                </li>
              ))}
            </ul>
          </section>
        )}

        {previousProject && nextProject && (
          <nav className="project-navigation" aria-label="Browse projects">
            <a href={`/projects/${previousProject.slug}`} rel="prev">
              <span className="section-number"><span aria-hidden="true">←</span> Previous Project</span>
              <strong>{previousProject.title}</strong>
            </a>
            <a href={`/projects/${nextProject.slug}`} rel="next">
              <span className="section-number">Next Project <span aria-hidden="true">→</span></span>
              <strong>{nextProject.title}</strong>
            </a>
          </nav>
        )}
      </main>
      <SiteFooter />
      {lightboxIndex !== null && lightboxImages.length > 0 && (
        <MediaLightbox images={lightboxImages} initialIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </>
  )
}
