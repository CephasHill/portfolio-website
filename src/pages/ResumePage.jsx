import PageShell from '../components/PageShell'
import { siteLinks } from '../data/siteLinks'

export default function ResumePage() {
  const pdfResumeUrl = siteLinks.resumeUrl && /\.pdf(?:$|[?#])/i.test(siteLinks.resumeUrl) ? siteLinks.resumeUrl : null

  return (
    <PageShell eyebrow="02 / Resume" title="Resume">
      <section className="section page-content">
        <div className="resume-intro">
          <div>
            <p className="section-number">PETER HILL</p>
            <h2>Technical Artist / Programmer</h2>
            <p className="resume-summary">Computer Science: Animation and Games student specializing in production pipeline tools, media workflow automation, and computer graphics programming. Experienced in Python, C++, and industry DCCs to streamline artist workflows, automate render and review pipelines, and solve complex technical challenges.</p>
            <div className="resume-intro-actions">
              <button className="resume-print-button" type="button" onClick={() => window.print()}>Print / Save PDF</button>
              {pdfResumeUrl && <a className="resume-pdf-link" href={pdfResumeUrl} target="_blank" rel="noreferrer">Download PDF ↗</a>}
            </div>
          </div>
          <div className="resume-contact">
            <a className="text-link" href={`mailto:${siteLinks.contactEmail}`}>{siteLinks.contactEmail}</a>
            <span>Provo, UT</span>
            <a className="text-link" href={siteLinks.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={siteLinks.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="resume-layout">
          <div>
            <section className="resume-section" aria-labelledby="experience-heading">
              <p className="section-number">EXPERIENCE</p>
              <h2 id="experience-heading">Professional experience</h2>
              <div className="resume-entry">
                <div className="resume-entry-heading"><h3>Visual Effects Artist <span>/ BYUtv</span></h3><p>02/2026 – Present</p></div>
                <ul>
                  <li>Automated studio workflows with Python: batch-published Nuke scripts to Deadline, consolidated renders for Premiere QC, standardized shot scripts, and streamlined the Nuke/Blender overscan pipeline.</li>
                  <li>Managed tracking and pipeline efficiency for two 100+ shot Studio C Season 23 sketches, including <a className="text-link" href="/projects/studio-c-spiderman-vfx">Spider-Man</a>; upgraded the master VFX sheet with automated progress tracking and QC workflows for 10+ employees.</li>
                  <li>Completed 75+ Nuke composites and led Blender 3D integration across <a className="text-link" href="/projects/studio-c-spiderman-vfx">Spider-Man</a> and Pokémon sketches and <a className="text-link" href="/projects/what-it-takes-documentary">What It Takes</a>. Built the custom foot-driven glider rig and earned my first IMDb credit.</li>
                </ul>
              </div>
              <div className="resume-entry">
                <div className="resume-entry-heading"><h3>Animator <span>/ BYU Integrity &amp; Compliance Office</span></h3><p>10/2023 – Present</p></div>
                <ul>
                  <li>Pioneered the office's lead animator role, managing the end-to-end 2D animation and rigging pipeline in After Effects and Duik.</li>
                  <li>Authored a production pipeline guide and interviewed, trained, and mentored three incoming animators.</li>
                </ul>
              </div>
              <div className="resume-entry">
                <div className="resume-entry-heading"><h3>On-Set SPFX/VFX Intern <span>/ The Chosen</span></h3><p>06/2026 · Goshen, UT</p></div>
                <ul>
                  <li>Worked 12-hour shoot days with the Kutcher Spectrum FX crew on practical in-camera atmospheric smoke, dust, fire, and weather effects.</li>
                  <li>Gained on-set VFX supervision experience with HDRI capture, camera tracking, and green screen deployment for post-production.</li>
                </ul>
              </div>
            </section>

            <section className="resume-section" aria-labelledby="projects-heading">
              <p className="section-number">SELECTED PROJECTS</p>
              <h2 id="projects-heading">Built and shipped</h2>
              <div className="resume-projects">
                <article>
                  <div className="resume-entry-heading"><h3><a className="text-link" href="/projects/cs455-ray-tracer">C++ Ray Tracer</a> <span>/ Graphics Programming</span></h3><p>02/2026 – 04/2026</p></div>
                  <p>Built a custom 3D ray tracer from scratch in C++, implementing lighting, material properties, and geometry intersection.</p>
                </article>
                <article>
                  <div className="resume-entry-heading"><h3><a className="text-link" href="/projects/daily-psalms-app">Daily Psalms App</a> <span>/ Android Application</span></h3><p>07/2026 – Present</p></div>
                  <p>Built an offline Kotlin and Jetpack Compose app with Python scraping/parsing scripts that compile public-domain texts and lexicons into a local JSON datastore.</p>
                </article>
                <article>
                  <div className="resume-entry-heading"><h3><a className="text-link" href="/projects/maya-python-train-generator">Maya Python Train Generator</a> <span>/ Procedural Pipeline Tool</span></h3><p>01/2025 – 02/2025</p></div>
                  <p>Created a Python tool using Maya cmds/API and a custom UI to procedurally generate customizable 3D train assets.</p>
                </article>
                <article>
                  <div className="resume-entry-heading"><h3>Honey Business <span>/ FX Artist (BYU Capstone)</span></h3><p>12/2025 – 04/2026</p></div>
                  <p>Developed procedural impact dust systems and Vellum grass character-interaction simulations in a multi-artist Houdini pipeline.</p>
                </article>
                <article>
                  <div className="resume-entry-heading"><h3><a className="text-link" href="/">Interactive VFX/TD Portfolio</a> <span>/ React &amp; Vite Web App</span></h3><p>10/2026 – Present</p></div>
                  <p>Designed and engineered this React 19, Vite 8, and vanilla CSS portfolio with an interactive Nuke-style SVG node graph, real-time Bezier routing, custom media lightbox, and automated AWS deployment.</p>
                </article>
                <article>
                  <div className="resume-entry-heading"><h3>NT Connect <span>/ React Web Application</span></h3><p>09/2026 – Present</p></div>
                  <p>Built a responsive single-page reading app in React and Vite on AWS EC2 with HTTPS, React Router, state management, and custom .usj/web parsers.</p>
                </article>
              </div>
            </section>
          </div>

          <aside>
            <section className="resume-section" aria-labelledby="skills-heading">
              <p className="section-number">TECHNICAL SKILLS</p>
              <h2 id="skills-heading">Toolkit</h2>
              <dl className="resume-skills">
                <div><dt>Programming &amp; data</dt><dd><ul className="resume-skill-chips">{'Python, C++, C, Java, Kotlin, JavaScript, SQL, HTML/CSS, VBA, Bash/Linux, Git, OpenGL, macOS'.split(', ').map((skill) => <li key={skill}>{skill}</li>)}</ul></dd></div>
                <div><dt>Web &amp; frameworks</dt><dd><ul className="resume-skill-chips">{'React, Vite, REST APIs, MySQL, JUnit, AWS EC2, Jetpack Compose, Android SDK, GitHub Copilot'.split(', ').map((skill) => <li key={skill}>{skill}</li>)}</ul></dd></div>
                <div><dt>Pipeline &amp; VFX</dt><dd><ul className="resume-skill-chips">{'Houdini, Nuke, Maya, Blender, Unreal Engine 5, Deadline, Substance Painter, Premiere Pro, After Effects'.split(', ').map((skill) => <li key={skill}>{skill}</li>)}</ul></dd></div>
              </dl>
            </section>

            <section className="resume-section" aria-labelledby="education-heading">
              <p className="section-number">EDUCATION</p>
              <h2 id="education-heading">Brigham Young University</h2>
              <p className="resume-meta">Bachelor of Science, Computer Science: Animation and Games<br />Minor: Ancient Near Eastern Studies<br />09/2023 – 04/2028 · Provo, UT</p>
              <p className="resume-note">Relevant coursework includes algorithm design and analysis, computer systems, advanced software construction, web programming, data structures, computer graphics, real-time techniques, 3D visual effects, scripting for animation, and technical art.</p>
            </section>
          </aside>
        </div>

        <div className="resume-footer">
          <a className="text-link" href="/portfolio">Explore selected work <span aria-hidden="true">→</span></a>
          <a className="text-link" href="/about">Learn more about Peter <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </PageShell>
  )
}
