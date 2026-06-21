
import { Link } from "react-router-dom";



import Card from "./Card";
import "../styles/components/feature-card.scss";

function FeatureCard({ title, description, icon, link }) {
  return (
    <Link to={link}>
      <Card className="feature-card" hover>
        <span className="feature-card__icon">{icon}</span>
        <h3 className="feature-card__title">{title}</h3>
        <p className="feature-card__description">{description}</p>
        <span className="feature-card__link">Explore →</span>
      </Card>
    </Link>
  );
}

export default FeatureCard;
