import { Link, NavLink } from "react-router-dom";

import "../styles/components/navbar.scss";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/workouts", label: "Workouts" },
  { to: "/nutrition", label: "Nutrition" },
  { to: "/progress", label: "Progress" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        FitTrack
      </Link>

      <ul className="navbar__links">
        {navLinks.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "navbar__link navbar__link--active" : "navbar__link"
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="navbar__actions">
        <Link to="/profile" className="navbar__profile">
          Profile
        </Link>
        <Link to="/login" className="navbar__login">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
