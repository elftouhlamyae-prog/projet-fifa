
import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addMatch } from "../../redux/actions/matchActions";
import "../../styles/matchs.css";

function AddMatch() {
  const dispatch = useDispatch();

  const leagues = useSelector((state) => state.league.leagues);
  const clubs = useSelector((state) => state.club.clubs);

  const [form, setForm] = useState({
    leagueId: "",
    homeClubId: "",
    awayClubId: "",
    date: "",
    time: "",
    stadium: "",
  });

  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const leagueClubs = clubs.filter(
    (c) => String(c.leagueId) === String(form.leagueId)
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handleLeagueChange = (e) => {
    setForm({
      ...form,
      leagueId: e.target.value,
      homeClubId: "",
      awayClubId: "",
    });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.homeClubId === form.awayClubId) {
      setMessage("Les deux clubs doivent être différents.");
      return;
    }

    const home = clubs.find(
      (c) => String(c.id) === String(form.homeClubId)
    );

    const away = clubs.find(
      (c) => String(c.id) === String(form.awayClubId)
    );

    const league = leagues.find(
      (l) => String(l.id) === String(form.leagueId)
    );

    if (!home || !away || !league) {
      setMessage("Veuillez choisir un championnat et deux clubs valides.");
      return;
    }

    const newMatch = {
      id: Date.now().toString(),

      leagueId: form.leagueId,
      leagueName: league.name,

      homeClubId: form.homeClubId,
      awayClubId: form.awayClubId,

      homeClubName: home.name,
      awayClubName: away.name,

      homeClubLogo: home.logo || "",
      awayClubLogo: away.logo || "",

      date: form.date,
      time: form.time,
      stadium: form.stadium,

      homeScore: 0,
      awayScore: 0,

      homeScorers: [],
      awayScorers: [],

      duration: 0,
      status: "À venir",
    };

    dispatch(addMatch(newMatch));
    setDone(true);
  };

  if (done) {
    return <Navigate to="/matchs" />;
  }

  return (
    <div className="container">
      <h1 className="page-title">Ajouter un match</h1>

      <Link
        to="/matchs"
        className="btn btn-bleu"
        style={{ marginBottom: "15px" }}
      >
        ← Retour aux matchs
      </Link>

      <form className="form add-match-form" onSubmit={handleSubmit}>
        <label>Championnat</label>

        <select
          name="leagueId"
          value={form.leagueId}
          onChange={handleLeagueChange}
          required
        >
          <option value="">-- Choisir un championnat --</option>

          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>

        <label>Club à domicile (المستضيف)</label>

        <select
          name="homeClubId"
          value={form.homeClubId}
          onChange={handleChange}
          required
          disabled={!form.leagueId}
        >
          <option value="">-- Choisir le club à domicile --</option>

          {leagueClubs.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <label>Club à l'extérieur</label>

        <select
          name="awayClubId"
          value={form.awayClubId}
          onChange={handleChange}
          required
          disabled={!form.leagueId}
        >
          <option value="">-- Choisir le club à l'extérieur --</option>

          {leagueClubs
            .filter((c) => String(c.id) !== String(form.homeClubId))
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <label>Date du match</label>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label>Heure du match</label>

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        />

        <label>Stade</label>

        <input
          type="text"
          name="stadium"
          value={form.stadium}
          onChange={handleChange}
          placeholder="Nom du stade"
          required
        />

        <label>Statut</label>
        <input type="text" value="À venir" disabled />

        {message && <p className="error">{message}</p>}

        <button
          type="submit"
          className="btn btn-or"
          style={{ marginTop: "20px" }}
        >
          Ajouter le match
        </button>
      </form>
    </div>
  );
}

export default AddMatch;
