import { NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="navbar" aria-label="Main Navigation">
      <ul>
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
