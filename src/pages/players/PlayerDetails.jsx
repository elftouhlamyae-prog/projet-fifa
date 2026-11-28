
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../../styles/players.css";

function PlayerDetails() {
  const { id } = useParams();

  const players = useSelector((state) => state.player.players);
  const clubs = useSelector((state) => state.club.clubs);

  const player = players.find((p) => String(p.id) === String(id));

  if (!player) {
    return (
      <div className="player-details-container">
        <h2>Player not found</h2>
        <Link to="/players">Back to Players</Link>
      </div>
    );
  }

  const club = clubs.find(
    (c) => String(c.id) === String(player.clubId)
  );

  const photo = player.photo || player.image || player.img;

  return (
    <div className="player-details-container">
      <h1>Player Details</h1>

      <div className="player-details-card">

        {photo ? (
          <img
            src={photo}
            alt={player.name}
            className="player-details-photo"
          />
        ) : (
          <div className="player-details-photo-placeholder">
            {player.name ? player.name.charAt(0).toUpperCase() : "P"}
          </div>
        )}

        <h2>{player.name}</h2>

        <div className="player-info">
          <p><strong>Country:</strong> {player.country || "Not specified"}</p>
          <p><strong>Position:</strong> {player.position || "Not specified"}</p>
          <p><strong>Number:</strong> {player.number || "Not specified"}</p>
          <p><strong>Club:</strong> {club ? club.name : "No club"}</p>
          <p><strong>Status:</strong> {player.status || "Active"}</p>
        </div>

        <div className="player-stats">
          <div className="stat-box">
            <h3>{player.matchesPlayed || 0}</h3>
            <p>Matches Played</p>
          </div>

          <div className="stat-box">
            <h3>{player.goals || 0}</h3>
            <p>Goals</p>
          </div>
        </div>

        <Link to="/players" className="back-btn">
          Back to Players
        </Link>

      </div>
    </div>
  );
}

export default PlayerDetails;
