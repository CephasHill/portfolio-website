import PageShell, { HeaderLink } from '../components/PageShell'
import { siteLinks } from '../data/siteLinks'

export default function AboutPage() {
  return (
    <PageShell eyebrow="04 / About" title="About">
      <section className="section page-content about-layout">
        <div className="about-narrative">
          <p>I&apos;m a Computer Science student at BYU with an emphasis in Animation, looking for opportunities in software engineering and technical direction. My passion lies in the intersection of tech and creativity, and being a TD is the perfect way to blend my technical skills with my artistic eye.</p>
          <p>I am a problem-solver at heart, and I&apos;m always looking for ways to make workflows and processes more efficient. I recently developed and published <a className="text-link" href="/projects/daily-psalms-app">an Android app</a> for Bible reading and habit tracking because in my personal Bible studies I noticed a gap in the current available tools. I&apos;m a total Bible nerd, including pursuing an Ancient Near Eastern Studies minor, so I was able to combine my passions in this project.</p>
          <p>I bring that same engineering mindset to my visual work. At BYUtv, I noticed bottlenecks in our production pipeline and proactively wrote Python scripts to speed up our small VFX team&apos;s productivity. At the BYU Integrity and Compliance Office, I manage the entire production pipeline as the lead animator. The administration and legal offices at BYU know that they can come to me if they want high-quality animated videos out of their ideas.</p>
          <p>Whether I&apos;m writing software, developing apps, or building procedural systems in 3D, my goal is always the same: solving problems to build better, more efficient systems and helping artists achieve their vision.</p>
          <aside className="about-contact-cta">
            <p className="section-number">CONTACT</p>
            <h2>Let&apos;s build something useful.</h2>
            <p>Recruiters and collaborators can reach out directly.</p>
            <HeaderLink href={siteLinks.contactEmail && `mailto:${siteLinks.contactEmail}`} label={siteLinks.contactEmail || 'TODO: Add contact email'} todoText="TODO: Add contact email" />
          </aside>
        </div>
        <aside className="about-specs" aria-label="Quick specs">
          <div className="about-specs-header"><span className="about-specs-status" aria-hidden="true" /><span>Profile / specs.json</span></div>
          <dl className="about-spec-list">
            <div><dt>Focus</dt><dd>VFX TD, Pipeline Tools, Graphics &amp; Software</dd></div>
            <div><dt>Core Stack</dt><dd>Houdini, Nuke, Python, C++, Unreal</dd></div>
            <div><dt>Education</dt><dd>BYU - BS CS: Animation &amp; Games, Minor: ANES</dd></div>
            <div><dt>Location</dt><dd>Provo, UT</dd></div>
          </dl>
          <nav className="about-spec-links" aria-label="Professional links">
            <a href="/demo-reel">Demo Reel <span aria-hidden="true">→</span></a>
            <a href={siteLinks.resumeUrl || '/resume'}>Resume <span aria-hidden="true">→</span></a>
            <a href="/portfolio">Portfolio <span aria-hidden="true">→</span></a>
          </nav>
        </aside>
      </section>
    </PageShell>
  )
}
