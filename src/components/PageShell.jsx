import { siteLinks } from '../data/siteLinks'

export function HeaderLink({ href, label, todoText }) {
  if (!href) return <span className="todo">{todoText || label}</span>
  return <a className="text-link" href={href}>{label}</a>
}

export function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social profiles">
      <a href={siteLinks.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      <a href={siteLinks.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  )
}

export function SiteHeader() {
  const pathname = window.location.pathname.replace(/\/$/, '') || '/'
  const isActive = (path) => pathname === path || (path === '/portfolio' && pathname.startsWith('/projects/'))

  return (
    <header className="site-header">
      <div className="header-bar">
        <a className="brand-mark" href="/" aria-label="Peter Hill home">PH<span>.</span></a>
        <nav aria-label="Primary" className="site-nav">
          <a href="/" aria-current={isActive('/') ? 'page' : undefined}>Home</a>
          <a className="site-nav-reel" href="/demo-reel" aria-current={isActive('/demo-reel') ? 'page' : undefined}>Demo reel</a>
          <a href={siteLinks.resumeUrl || '/resume'} aria-current={isActive('/resume') ? 'page' : undefined}>Resume</a>
          <a href="/portfolio" aria-current={isActive('/portfolio') ? 'page' : undefined}>Portfolio</a>
          <a href="/about" aria-current={isActive('/about') ? 'page' : undefined}>About</a>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer links" className="footer-links">
        <a href="/demo-reel">Demo Reel</a>
        <a href="/portfolio">Portfolio</a>
        <a href={siteLinks.resumeUrl || '/resume'}>Resume</a>
        <a href={siteLinks.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={siteLinks.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
      </nav>
      {siteLinks.contactEmail && <a className="footer-email" href={`mailto:${siteLinks.contactEmail}`}>{siteLinks.contactEmail}</a>}
    </footer>
  )
}

export default function PageShell({ eyebrow, title, children }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <div className="page-title page-title-shell">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  )
}
