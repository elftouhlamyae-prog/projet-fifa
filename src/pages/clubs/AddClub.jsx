
import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addClub } from "../../redux/actions/clubActions";

function AddClub() {
  const dispatch = useDispatch();

  const leagues = useSelector((state) => state.league.leagues);

  const [form, setForm] = useState({
    name: "",
    abbreviation: "",
    country: "",
    city: "",
    logo: "",
    leagueId: ""
  });

  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setForm({
          ...form,
          logo: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newClub = {
      id: Date.now(),
      name: form.name,
      abbreviation: form.abbreviation,
      country: form.country,
      city: form.city,
      logo: form.logo,
      leagueId: Number(form.leagueId)
    };

    dispatch(addClub(newClub));
    setDone(true);
  };

  if (done) {
    return <Navigate to="/clubs" />;
  }

  return (
    <div className="container">
      <h1 className="page-title">Ajouter un club</h1>

      <Link
        to="/clubs"
        className="btn btn-bleu"
        style={{ marginBottom: "15px" }}
      >
        ← Retour aux clubs
      </Link>

      <form className="form add-club-form" onSubmit={handleSubmit}>

        <label>Nom du club</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Abréviation</label>
        <input
          type="text"
          name="abbreviation"
          placeholder="Ex : MCI"
          maxLength="5"
          value={form.abbreviation}
          onChange={handleChange}
          required
        />

        <label>Pays</label>
        <input
          type="text"
          name="country"
          value={form.country}
          onChange={handleChange}
          required
        />

        <label>Ville</label>
        <input
          type="text"
          name="city"
          value={form.city}
          onChange={handleChange}
          required
        />

        <label>Logo du club</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <label>Ou ajouter le lien du logo</label>
        <input
          type="text"
          name="logo"
          placeholder="https://..."
          value={form.logo.startsWith("data:") ? "" : form.logo}
          onChange={handleChange}
        />

        {form.logo && (
          <div style={{ marginTop: "15px", marginBottom: "15px" }}>
            <p>Aperçu du logo :</p>
            <img
              src={form.logo}
              alt="Logo du club"
              style={{
                width: "120px",
                height: "120px",
                objectFit: "contain"
              }}
            />
          </div>
        )}

        <label>Championnat</label>
        <select
          name="leagueId"
          value={form.leagueId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choisir un championnat --</option>

          {leagues.map((league) => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="btn btn-or"
          style={{ marginTop: "20px" }}
        >
          Ajouter
        </button>

      </form>
    </div>
  );
}

export default AddClub;
