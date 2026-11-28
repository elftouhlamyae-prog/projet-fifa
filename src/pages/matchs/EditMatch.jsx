
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { updateMatch } from "../../redux/actions/matchActions";
import "../../styles/matchs.css";

function EditMatch() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const matchs = useSelector((state) => state.match.matchs);

  const match = matchs.find(
    (m) => String(m.id) === String(id)
  );

  const [homeScore, setHomeScore] = useState(
    match?.homeScore ?? 0
  );

  const [awayScore, setAwayScore] = useState(
    match?.awayScore ?? 0
  );

  const [status, setStatus] = useState(
    match?.status || "À venir"
  );

  const [duration, setDuration] = useState(
    match?.duration ?? 0
  );

  const [homeScorers, setHomeScorers] = useState(
    Array.isArray(match?.homeScorers)
      ? match.homeScorers.join(", ")
      : match?.homeScorers || ""
  );

  const [awayScorers, setAwayScorers] = useState(
    Array.isArray(match?.awayScorers)
      ? match.awayScorers.join(", ")
      : match?.awayScorers || ""
  );

  if (!match) {
    return (
      <div className="container">
        <h2>Match introuvable</h2>
        <Link to="/matchs">Retour aux matchs</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedMatch = {
      ...match,

      homeScore: Number(homeScore),
      awayScore: Number(awayScore),

      status: status,
      duration: Number(duration),

      homeScorers: homeScorers
        .split(",")
        .map((name) => name.trim())
        .filter((name) => name !== ""),

      awayScorers: awayScorers
        .split(",")
        .map((name) => name.trim())
        .filter((name) => name !== "")
    };

    dispatch(updateMatch(updatedMatch));
    navigate("/matchs");
  };

  return (
    <div className="container">
      <h1 className="page-title">Modifier le match</h1>

      <form
        className="form add-match-form"
        onSubmit={handleSubmit}
      >
        <label>Équipe à domicile</label>
        <input
          type="text"
          value={match.homeClubName || ""}
          disabled
        />

        <label>Score domicile</label>
        <input
          type="number"
          min="0"
          value={homeScore}
          onChange={(e) => setHomeScore(e.target.value)}
          required
        />

        <label>Équipe extérieure</label>
        <input
          type="text"
          value={match.awayClubName || ""}
          disabled
        />

        <label>Score extérieur</label>
        <input
          type="number"
          min="0"
          value={awayScore}
          onChange={(e) => setAwayScore(e.target.value)}
          required
        />

        <label>Statut</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="À venir">À venir</option>
          <option value="En cours">En cours</option>
          <option value="Terminé">Terminé</option>
        </select>

        <label>Durée (minutes)</label>
        <input
          type="number"
          min="0"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <label>Buteurs domicile</label>
        <input
          value={homeScorers}
          onChange={(e) => setHomeScorers(e.target.value)}
          placeholder="Exemple : Mbappe, Dembele"
        />

        <label>Buteurs extérieur</label>
        <input
          value={awayScorers}
          onChange={(e) => setAwayScorers(e.target.value)}
          placeholder="Exemple : Haaland"
        />

        <button type="submit" className="btn btn-or">
          Enregistrer les modifications
        </button>

        <Link to="/matchs" className="btn btn-bleu">
          Annuler
        </Link>
      </form>
    </div>
  );
}

export default EditMatch;
