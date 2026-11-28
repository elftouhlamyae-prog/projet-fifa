
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "../../styles/leagueDetails.css";
function LeagueDetails() {
  const location = useLocation();
  const id = Number(location.pathname.split("/")[2]);

  const leagues = useSelector((state) => state.league.leagues);
  const clubs = useSelector((state) => state.club.clubs);
  const matchs = useSelector((state) => state.match.matchs);

  const league = leagues.find((l) => l.id === id);

  if (!league) {
    return (
      <div className="details-container">
        <h1>Championnat introuvable</h1>
        <Link to="/leagues" className="back-btn">
          Retour aux championnats
        </Link>
      </div>
    );
  }

  const leagueClubs = clubs.filter((c) => c.leagueId === league.id);
  const leagueMatchs = matchs.filter((m) => m.leagueId === league.id);

  return (
    <div className="details-container">

      <div className="league-hero">
        <div className="hero-content">
          <p className="hero-label">FIFA • CHAMPIONSHIPS</p>

          <h1>{league.name}</h1>

          <p className="hero-country">
            {league.country} • Saison {league.season}
          </p>

          <Link to="/leagues" className="back-btn">
            ← Retour aux championnats
          </Link>
        </div>
      </div>

      <div className="details-content">

        <h2 className="section-title">Statistiques</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <span>🏆</span>
            <h2>{leagueClubs.length}</h2>
            <p>Clubs participants</p>
          </div>

          <div className="stat-card">
            <span>⚽</span>
            <h2>{leagueMatchs.length}</h2>
            <p>Matchs programmés</p>
          </div>

          <div className="stat-card">
            <span>📅</span>
            <h2>{league.year || "N/A"}</h2>
            <p>Année</p>
          </div>
        </div>

        <h2 className="section-title">Informations du championnat</h2>

        <div className="info-card">
          <div>
            <span>Nom</span>
            <h3>{league.name}</h3>
          </div>

          <div>
            <span>Pays</span>
            <h3>{league.country}</h3>
          </div>

          <div>
            <span>Saison</span>
            <h3>{league.season}</h3>
          </div>

          <div>
            <span>Statut</span>
            <h3>{league.status || "Non spécifié"}</h3>
          </div>
        </div>

        <h2 className="section-title">Clubs participants</h2>

        <div className="details-list">
          {leagueClubs.length > 0 ? (
            leagueClubs.map((club) => (
              <div className="list-card" key={club.id}>
                <span>🛡️</span>
                <h3>{club.name}</h3>
              </div>
            ))
          ) : (
            <p className="empty-message">Aucun club disponible.</p>
          )}
        </div>

        <h2 className="section-title">Matchs du championnat</h2>

        <div className="details-list">
          {leagueMatchs.length > 0 ? (
            leagueMatchs.map((match) => (
              <div className="list-card" key={match.id}>
                <span>⚽</span>
                <h3>Match #{match.id}</h3>
              </div>
            ))
          ) : (
            <p className="empty-message">Aucun match disponible.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default LeagueDetails;
