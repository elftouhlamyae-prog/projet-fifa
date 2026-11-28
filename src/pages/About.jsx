
import React from "react";
import { Link } from "react-router-dom";
import "../styles/about.css";

function About() {
  return (
    <div className="about-page">

    
      <section className="about-hero">
        <div className="about-hero-overlay">
          <span className="about-tag">THE BEAUTIFUL GAME</span>
          <h1>L'HISTOIRE DU FOOTBALL</h1>
          <p>
            Depuis ses débuts jusqu'aux plus grands stades du monde,
            le football est devenu une passion universelle.
          </p>
          <a href="#football-history" className="about-hero-link">
            Découvrir son histoire ↓
          </a>
        </div>
      </section>

    
      <section className="history-section" id="football-history">
        <div className="history-heading">
          <span className="about-tag">UNE HISTOIRE UNIQUE</span>
          <h2>Un sport, une histoire, des millions de passionnés.</h2>
          <p>
            Le football moderne est né en Angleterre au XIXe siècle.
            Depuis, il a traversé les frontières et les générations
            pour devenir un phénomène mondial.
          </p>
        </div>

        <div className="history-timeline">

          <div className="history-item">
            <div className="history-year">1863</div>
            <div className="history-line"></div>
            <div className="history-text">
              <h3>Les débuts du football moderne</h3>
              <p>
                Les premières règles officielles du football sont
                établies en Angleterre.
              </p>
            </div>
          </div>

          <div className="history-item">
            <div className="history-year">1904</div>
            <div className="history-line"></div>
            <div className="history-text">
              <h3>Naissance de la FIFA</h3>
              <p>
                La FIFA est fondée pour organiser et développer
                le football à l'échelle internationale.
              </p>
            </div>
          </div>

          <div className="history-item">
            <div className="history-year">1930</div>
            <div className="history-line"></div>
            <div className="history-text">
              <h3>La première Coupe du Monde</h3>
              <p>
                L'Uruguay accueille la première édition de la
                Coupe du Monde de football.
              </p>
            </div>
          </div>

          <div className="history-item">
            <div className="history-year">Aujourd'hui</div>
            <div className="history-line"></div>
            <div className="history-text">
              <h3>Une passion mondiale</h3>
              <p>
                Le football rassemble des millions de supporters
                autour des clubs et des grandes compétitions.
              </p>
            </div>
          </div>

        </div>
      </section>

   
      <section className="about-discover">
        <div className="discover-heading">
          <span className="about-tag">EXPLOREZ LE FOOTBALL</span>
          <h2>Tout le football, au même endroit</h2>
          <p>
            Découvrez les différentes parties de notre plateforme.
          </p>
        </div>

        <div className="discover-grid">

          <Link to="/leagues" className="discover-card">
            <img
              src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900"
              alt="Championnats"
            />
            <div className="discover-overlay">
              <span>01 / COMPÉTITIONS</span>
              <h3>Championnats</h3>
              <p>Découvrez les compétitions de football.</p>
              <b>Explorer →</b>
            </div>
          </Link>

          <Link to="/clubs" className="discover-card">
            <img
              src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=900"
              alt="Clubs"
            />
            <div className="discover-overlay">
              <span>02 / ÉQUIPES</span>
              <h3>Clubs</h3>
              <p>Explorez les équipes et leurs informations.</p>
              <b>Explorer →</b>
            </div>
          </Link>

          <Link to="/players" className="discover-card">
            <img
              src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900"
              alt="Joueurs"
            />
            <div className="discover-overlay">
              <span>03 / TALENTS</span>
              <h3>Joueurs</h3>
              <p>Découvrez les joueurs et leurs clubs.</p>
              <b>Explorer →</b>
            </div>
          </Link>

          <Link to="/matchs" className="discover-card">
            <img
              src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900"
              alt="Matchs"
            />
            <div className="discover-overlay">
              <span>04 / RENCONTRES</span>
              <h3>Matchs</h3>
              <p>Consultez les rencontres et les résultats.</p>
              <b>Explorer →</b>
            </div>
          </Link>

        </div>
      </section>

      
      <section className="about-project">
        <div className="project-image">
          <img
            src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1000"
            alt="Terrain de football"
          />
        </div>

        <div className="project-content">
          <span className="about-tag">À PROPOS DU PROJET</span>
          <h2>FIFA Football App</h2>

          <p>
            FIFA Football App est une application web dédiée à la
            gestion des compétitions de football.
          </p>

          <p>
            Elle permet aux administrateurs de consulter les
            championnats, gérer les clubs et leurs joueurs, et
            organiser les matchs facilement.
          </p>

          <p>
            Notre objectif est de centraliser les informations
            du football dans une seule plateforme simple,
            pratique et organisée.
          </p>

          <Link to="/leagues" className="project-button">
            Explorer la plateforme →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default About;
