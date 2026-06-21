import { useNavigate } from "react-router-dom";

import Button from "../components/Button";
import FeatureCard from "../components/FeatureCard";
import StatCard from "../components/StatCard";
import { homeFeatures } from "../data/mockData";
import { useFitnessStats } from "../hooks/useFitnessStats";
import "../styles/pages/home.scss";

function Home() {
  const navigate = useNavigate();
  const { homeStats } = useFitnessStats();

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-content">
          <h1>Your Fitness Journey Starts Here</h1>
          <p className="home__subtitle">
            Track workouts, monitor nutrition, and visualize your progress — all
            in one place.
          </p>
          <div className="home__actions">
            <Button size="lg" onClick={() => navigate("/dashboard")}>
              Go to Dashboard
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate("/register")}
            >
              Get Started Free
            </Button>
          </div>
        </div>
        <div className="home__hero-stats">
          {homeStats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="home__features">
        <h2>Everything You Need</h2>
        <div className="grid grid--3">
          {homeFeatures.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
