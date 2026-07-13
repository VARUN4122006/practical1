function Portfolio() {
  return (
    <main>
      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Frontend Developer</p>
          <h1>Hello, I am Varun</h1>
          <p className="hero-text">
            I build simple, attractive, and responsive websites using React,
            JavaScript, HTML, and CSS.
          </p>
          <div className="hero-actions">
            <a className="secondary-button" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
        <div className="profile-card" aria-label="Portfolio profile summary">
          <span className="avatar">V</span>
          <h2>Web Developer</h2>  
          <p>React enthusiast focused on clean layouts and smooth user experience.</p>
        </div>
      </section>

      <section className="content-section" id="about">
        <div>
          <p className="eyebrow">About Me</p>
          <h2>Creative developer with a practical mindset.</h2>
        </div>
        <p>
          I enjoy converting ideas into working interfaces. My focus is writing
          readable code, building responsive screens, and improving every small
          detail that makes a website easier to use.
        </p>
      </section>

      <section className="content-section skills-section">
        <div>
          <p className="eyebrow">Skills</p>
          <h2>Tools I use</h2>
        </div>
        <ul className="skill-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Responsive Design</li>
        </ul>
      </section>

      
    </main>
  )
}

export default Portfolio
