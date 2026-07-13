import { Link } from 'react-router-dom'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-meta">
        <span>{project.number}</span>
        <span>{project.stack}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <span className="project-arrow" aria-hidden="true">↗</span>
    </article>
  )
}

function Portfolio({ profile, skills, projects }) {
  return (
    <main className="page-main">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I&apos;m {profile.name}</p>
          <h1>Designing the web with purpose and personality.</h1>
          <p className="hero-text">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/projects">View my work <span>↗</span></Link>
            <Link className="secondary-button" to="/contact">Let&apos;s talk</Link>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative developer portrait">
          <span className="art-code">&lt;/&gt;</span>
          <span className="art-initial">{profile.name.charAt(0)}</span>
          <span className="availability">Available for work</span>
        </div>
      </section>

      <section className="split-section">
        <div>
          <p className="section-number">01 / About</p>
          <h2>Creative thinking.<br />Practical building.</h2>
        </div>
        <div className="section-copy">
          <p>I enjoy transforming early ideas into polished digital experiences that work beautifully on every screen.</p>
          <Link className="text-link" to="/about">More about me <span>→</span></Link>
        </div>
      </section>

      <section className="skills-strip" aria-label="Skills">
        <ul className="skill-list">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>

      <section className="projects-section">
        <div className="section-heading">
          <div>
            <p className="section-number">02 / Selected work</p>
            <h2>A few things I&apos;ve built.</h2>
          </div>
          <Link className="text-link" to="/projects">See all projects <span>→</span></Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </section>
    </main>
  )
}

export function Projects({ projects }) {
  return (
    <main className="page-main">
      <section className="page-intro compact-intro">
        <p className="eyebrow">Selected work</p>
        <h1>Projects shaped by clarity and curiosity.</h1>
        <p className="large-copy">A collection of responsive interfaces built with reusable React components.</p>
      </section>
      <section className="projects-section page-projects">
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </section>
    </main>
  )
}

export function Contact({ profile }) {
  return (
    <main className="page-main">
      <section className="contact-page">
        <p className="eyebrow">Start a conversation</p>
        <h1>Let&apos;s make something worth sharing.</h1>
        <p className="large-copy">Have an idea, opportunity, or just want to say hello? My inbox is open.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <span>↗</span></a>
      </section>
    </main>
  )
}

export default Portfolio
