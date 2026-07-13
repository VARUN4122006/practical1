import { Link } from 'react-router-dom'

function Footer({ name, email }) {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {name}</p>
      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/projects">Work</Link>
        <a href={`mailto:${email}`}>Email</a>
      </div>
    </footer>
  )
}

export default Footer
