import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <section className="home">
      <div className="stripe stripe-top"></div>
      <div className="stripe stripe-bottom"></div>

      <div className="home-content">
        <p className="home-tag">THE WORLD OF FOOTBALL</p>

        <h1 className="home-title">
          WELCOME TO <span>FIFA</span>
        </h1>

        <p className="home-text">
          Discover the world of football, explore championships, clubs,
          players and matches from around the globe.
        </p>

        <Link to="/About" className="home-btn">
          EXPLORE MORE <span className="arrow">→</span>
        </Link>
      </div>
    </section>
  );
}

export default Home;