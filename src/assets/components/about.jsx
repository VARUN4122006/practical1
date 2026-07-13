import { Link } from 'react-router-dom'

function About({ profile, skills }) {
  return (
    <main className="page-main">
      <section className="page-intro">
        <p className="eyebrow">About me</p>
        <h1>I turn ideas into clear, useful interfaces.</h1>
        <p className="large-copy">
          I am {profile.name}, a {profile.role.toLowerCase()} who enjoys combining
          clean code, responsive layouts, and thoughtful interaction design.
        </p>
      </section>

      <section className="split-section">
        <div>
          <p className="section-number">01 / Approach</p>
          <h2>Simple on purpose.</h2>
        </div>
        <p>
          I break a problem into reusable components, keep the experience easy to
          understand, and refine the small details that make a product feel complete.
        </p>
      </section>

      <section className="split-section">
        <div>
          <p className="section-number">02 / Toolkit</p>
          <h2>What I work with.</h2>
        </div>
        <ul className="skill-list">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>

      <section className="page-cta">
        <h2>Have a project in mind?</h2>
        <Link className="text-link" to="/contact">Let&apos;s talk <span>↗</span></Link>
      </section>
    </main>
  )
}

export default About
