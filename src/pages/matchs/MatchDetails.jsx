
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../../styles/matchs.css";

function MatchDetails() {
  const { id } = useParams();

  const matchs = useSelector((state) => state.match.matchs);
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);

  const match = matchs.find(
    (m) => String(m.id) === String(id)
  );

  if (!match) {
    return (
      <div className="container">
        <h2>Match introuvable</h2>
        <Link to="/matchs">Retour aux matchs</Link>
      </div>
    );
  }

  const home = clubs.find(
    (c) => String(c.id) === String(match.homeClubId)
  );

  const away = clubs.find(
    (c) => String(c.id) === String(match.awayClubId)
  );

  const league = leagues.find(
    (l) => String(l.id) === String(match.leagueId)
  );

  const homeName = home?.name || match.homeClubName || "Club domicile";
  const awayName = away?.name || match.awayClubName || "Club extérieur";

  const homeLogo = home?.logo || match.homeClubLogo;
  const awayLogo = away?.logo || match.awayClubLogo;

  let winner = "Match nul";

  if (match.status !== "Terminé") {
    winner = "Pas encore décidé";
  } else if (match.homeScore > match.awayScore) {
    winner = homeName;
  } else if (match.awayScore > match.homeScore) {
    winner = awayName;
  }

  const homeScorers = Array.isArray(match.homeScorers)
    ? match.homeScorers
    : match.homeScorers
    ? [match.homeScorers]
    : [];

  const awayScorers = Array.isArray(match.awayScorers)
    ? match.awayScorers
    : match.awayScorers
    ? [match.awayScorers]
    : [];

  return (
    <div className="container">
      <h1 className="page-title">Détails du match</h1>

      <div className="match-card">
        <p className="match-league">
          {league?.name || match.leagueName || "Championnat"}
        </p>

        <div className="match-teams">
          <div className="match-team">
            {homeLogo ? (
              <img src={homeLogo} alt={homeName} />
            ) : (
              <div className="match-logo-fallback">
                {homeName.charAt(0)}
              </div>
            )}

            <h3>{homeName}</h3>
            <span>Domicile</span>
          </div>

          <div className="match-result">
            {match.status === "À venir" ? (
              <strong>VS</strong>
            ) : (
              <strong>
                {match.homeScore ?? 0} - {match.awayScore ?? 0}
              </strong>
            )}
          </div>

          <div className="match-team">
            {awayLogo ? (
              <img src={awayLogo} alt={awayName} />
            ) : (
              <div className="match-logo-fallback">
                {awayName.charAt(0)}
              </div>
            )}

            <h3>{awayName}</h3>
            <span>Extérieur</span>
          </div>
        </div>

        <div className="match-info">
          <p>Date : {match.date || "Non définie"}</p>
          <p>Heure : {match.time || "--:--"}</p>
          <p>Stade : {match.stadium || "Non défini"}</p>
          <p>Durée : {match.duration || 0} minutes</p>
          <p>Statut : {match.status}</p>
          <p>Vainqueur : {winner}</p>
        </div>

        <div>
          <h3>Buteurs</h3>

          <p>
            {homeName} :{" "}
            {homeScorers.length > 0
              ? homeScorers.join(", ")
              : "Aucun buteur disponible"}
          </p>

          <p>
            {awayName} :{" "}
            {awayScorers.length > 0
              ? awayScorers.join(", ")
              : "Aucun buteur disponible"}
          </p>
        </div>

        <div className="match-actions">
          <Link
            to={`/matchs/${match.id}/edit`}
            className="match-edit-btn"
          >
            Modifier
          </Link>

          <Link to="/matchs" className="match-details-btn">
            Retour aux matchs
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MatchDetails;
