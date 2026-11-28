import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateLeague } from "../../redux/actions/leagueActions";

function EditLeague() {
  const dispatch = useDispatch();
  const location = useLocation();

  const id = Number(location.pathname.split("/")[2]);

  const leagues = useSelector((state) => state.league.leagues);
  const league = leagues.find((l) => l.id === id);

  
  const [form, setForm] = useState({
    name: league ? league.name : "",
    country: league ? league.country : "",
    season: league ? league.season : "",
    year: league ? league.year : 2026,
    status: league ? league.status : "active",
  });

  const [done, setDone] = useState(false);

  if (done) {
    return <Navigate to="/leagues" />;
  }

  if (!league) {
    return (
      <div className="container">
        <h1 className="page-title">Championnat introuvable</h1>
        <Link to="/leagues" className="btn btn-bleu">
          ← Retour aux championnats
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedLeague = {
      ...league,
      name: form.name,
      country: form.country,
      season: form.season,
      year: Number(form.year),
      status: form.status,
    };

    dispatch(updateLeague(updatedLeague));
    setDone(true);
  };

  return (
    <div className="container">
      <h1 className="page-title">Modifier le championnat</h1>

      <Link to="/leagues" className="btn btn-bleu" style={{ marginBottom: "15px" }}>
        ← Retour aux championnats
      </Link>

      <form className="form" onSubmit={handleSubmit}>
        <label>Nom du championnat</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Pays</label>
        <input type="text" name="country" value={form.country} onChange={handleChange} required />

        <label>Saison</label>
        <input type="text" name="season" value={form.season} onChange={handleChange} required />

        <label>Année</label>
        <input type="number" name="year" value={form.year} onChange={handleChange} required />

        <label>Statut</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="active">active</option>
          <option value="suspendu">suspendu</option>
        </select>

        <button type="submit" className="btn btn-or" style={{ marginTop: "20px" }}>
          Enregistrer
        </button>
      </form>
    </div>
  );
}

export default EditLeague;