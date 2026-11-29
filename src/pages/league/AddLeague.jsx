import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addLeague } from "../../redux/actions/leagueActions";

function AddLeague() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    country: "",
    season: "",
    year: 2026,
    status: "active",
  });

  const [done, setDone] = useState(false);

  if (done) {
    return <Navigate to="/leagues" />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLeague = {
      id: Date.now(), 
      name: form.name,
      country: form.country,
      season: form.season,
      year: Number(form.year),
      statistics: { matchs: 0, clubs: 0 },
      status: form.status,
    };

    dispatch(addLeague(newLeague));
    setDone(true);
  };

  return (
    <div className="container">
      <h1 className="page-title">Ajouter un championnat</h1>

      <Link to="/leagues" className="btn btn-bleu" style={{ marginBottom: "15px" }}>
        ← Retour aux championnats
      </Link>

      <form className="form" onSubmit={handleSubmit}>
        <label>Nom du championnat</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Pays</label>
        <input type="text" name="country" value={form.country} onChange={handleChange} required />

        <label>Saison</label>
        <input
          type="text"
          name="season"
          placeholder="Ex : 2026-27 Premier League"
          value={form.season}
          onChange={handleChange}
          required
        />

        <label>Année</label>
        <input type="number" name="year" value={form.year} onChange={handleChange} required />

        <label>Statut</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="active">active</option>
          <option value="suspendu">suspendu</option>
        </select>

        <button type="submit" className="btn btn-or" style={{ marginTop: "20px" }}>
          Ajouter
        </button>
      </form>
    </div>
  );
}

export default AddLeague;