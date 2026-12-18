import PageShell from '../components/PageShell'
import { siteLinks } from '../data/siteLinks'
import { projects } from '../data/projects'

const shots = [
  { timecode: '0:02', title: 'Porsche 911 Live-Action Integration', description: 'Photorealistic CGI Porsche 911 integration into live-action footage, including CG breakdown. On-set VFX supervision and planning, HDRI capture, 3D camera tracking in Syntheyes, accurate CG lighting and reflections in Houdini, custom procedural UVs and material replacements, and final composite in Nuke.', projectSlug: 'porsche-911-turbo-s-vfx' },
  { timecode: '0:18', title: 'Crucifixion Still Life & Crown of Thorns Turntable', description: 'Photorealistic scene featuring historically accurate items from the crucifixion, alongside a hero asset look-dev breakdown. Modeled in Maya, textured in Substance Painter.', projectSlug: 'crucifixion-still-life' },
  { timecode: '0:24', title: 'Honey Business Short Film', description: 'FX work for BYU Animation’s 2026 Capstone “Honey Business.” Procedural dust system triggered by geometry friction and impact. Vellum-simulated grass interaction with character.' },
  { timecode: '0:29', title: 'What It Takes (Documentary)', description: 'Object removal, clean plating, and 2D tracking to remove distracting background elements from the shot.', projectSlug: 'what-it-takes-documentary', documentaryUrl: 'https://youtu.be/KLi2Bwu0KHQ' },
  { timecode: '0:35', title: 'Rocket Launch FX', description: 'Houdini Pyro simulation depicting a rocket launch malfunction. Features procedural smoke plumes and fire.', projectSlug: 'rocket-crash-pyro-fx' },
  { timecode: '0:41', title: 'Geyser Simulation', description: 'Houdini particle simulation utilizing custom forces to drive particle physics and mist density.', projectSlug: 'geyser-particle-simulation' },
  { timecode: '0:45', title: 'Python Train Generator', description: 'Pipeline tool written in Python (Maya API). Generates procedural train configurations via a custom UI, allowing users to sequence specific cars and track lengths.', projectSlug: 'maya-python-train-generator' },
]

export default function DemoReelPage() {
  const publishedSlugs = new Set(projects.filter((project) => project.published).map((project) => project.slug))

  return (
    <PageShell eyebrow="01 / Demo Reel" title="Demo reel">
      <section className="section page-content">
        <div className="reel-cinema">
          <div className="reel-cinema-header">
          <div>
            <p className="section-number">VFX GENERALIST REEL</p>
            <h2>VFX Generalist Reel</h2>
          </div>
            <div className="reel-cinema-meta">
              <span>June 2026</span>
              <a className="text-link" href={siteLinks.reelUrl} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
            </div>
          </div>
          <div className="reel-video">
            <iframe
              src="https://www.youtube.com/embed/I_KEfc8GeYQ"
              title="VFX Generalist Reel - June 2026"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
        <div className="reel-breakdown">
          <h2 className="reel-breakdown-heading">Shot breakdown</h2>
          <ol className="reel-breakdown-list">
            {shots.map((shot) => {
              const hasPublishedProject = shot.projectSlug && publishedSlugs.has(shot.projectSlug)
              return (
                <li className="reel-shot" key={shot.timecode}>
                  <span className="reel-timecode">{shot.timecode}</span>
                  <div className="reel-shot-content">
                    <h3>{shot.title}</h3>
                    <p>{shot.description}</p>
                    {shot.documentaryUrl && <a className="reel-documentary-link" href={shot.documentaryUrl} target="_blank" rel="noreferrer">Full documentary ↗</a>}
                    {hasPublishedProject && <a className="reel-project-link" href={`/projects/${shot.projectSlug}`}>View project ↗</a>}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </PageShell>
  )
}
