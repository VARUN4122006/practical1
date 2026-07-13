import { Link, NavLink } from 'react-router-dom'

function Header({ brand, navItems }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Portfolio home">
        {brand}
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
