import { Link } from "react-router-dom";

import "../styles/components/footer.scss";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/workouts", label: "Workouts" },
  { to: "/nutrition", label: "Nutrition" },
  { to: "/progress", label: "Progress" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/profile", label: "Profile" },
  { to: "/contact", label: "Contact" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            FitTrack
          </Link>
          <p>
            Train with intention, track your progress, and keep every workout
            moving forward.
          </p>
        </div>

        <div className="footer__links">
          <h3>Explore</h3>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__cta">
          <span className="footer__eyebrow">Ready to move?</span>
          <h3>Log your next session now.</h3>
          <p>Keep your workouts, meals, and progress in one place.</p>
          <div className="footer__actions">
            <Link to="/contact" className="footer__button">
              Contact Us
            </Link>
            <Link
              to="/workouts"
              className="footer__button footer__button--secondary"
            >
              Start Workout
            </Link>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {year} FitTrack</span>
        <span>Built for consistency and better training habits.</span>
      </div>
    </footer>
  );
}

export default Footer;
