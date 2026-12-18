import ProjectCard from '../components/ProjectCard'
import HeroNodeGraph from '../components/HeroNodeGraph'
import { HeaderLink, SiteFooter, SiteHeader, SocialLinks } from '../components/PageShell'
import { siteLinks } from '../data/siteLinks'

export default function HomePage({ projects }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">VFX / Animation Technical Director</p>
            <h1 id="home-heading">Peter Hill</h1>
            <p className="hero-intro">I build artist-friendly tools and production workflows that connect code, images, and real-time worlds.</p>
            <p className="hero-toolkit">Houdini <span>·</span> Nuke <span>·</span> Python <span>·</span> C++ <span>·</span> Unreal</p>
            <div className="hero-actions">
              <a className="hero-button hero-button-primary" href="/demo-reel">Watch Demo Reel <span aria-hidden="true">→</span></a>
              <a className="hero-button hero-button-secondary" href="/portfolio">Explore Portfolio <span aria-hidden="true">→</span></a>
            </div>
            <SocialLinks />
          </div>
          <HeroNodeGraph />
        </div>
      </section>
      <main id="main-content">
        <section aria-labelledby="featured-heading" className="section">
          <div className="section-heading section-heading-row">
            <div><p className="section-number">FEATURED</p><h2 id="featured-heading">Featured work</h2></div>
            <span className="section-aside">01 — {String(projects.length).padStart(2, '0')}</span>
          </div>
          {projects.length > 0 ? <div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <p>No featured projects yet.</p>}
        </section>
        <section aria-labelledby="contact-heading" className="section home-contact">
          <div className="section-heading">
            <p className="section-number">CONTACT ME</p>
            <h2 id="contact-heading">Let&apos;s work together</h2>
          </div>
          <p>Recruiters and collaborators can reach out directly:</p>
          <HeaderLink
            href={siteLinks.contactEmail && `mailto:${siteLinks.contactEmail}`}
            label={siteLinks.contactEmail || 'TODO: Add contact email'}
            todoText="TODO: Add contact email"
          />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
