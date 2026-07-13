function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Portfolio home">
        Portfolio
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Header
