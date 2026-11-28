
import React, { useState, useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateClub } from "../../redux/actions/clubActions";

function EditClub() {
  const dispatch = useDispatch();
  const location = useLocation();

  const id = location.pathname.split("/")[2];

  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);

  const club = clubs.find((c) => String(c.id) === String(id));

  const [form, setForm] = useState({
    name: "",
    abbreviation: "",
    country: "",
    city: "",
    logo: "",
    leagueId: "",
  });

  const [done, setDone] = useState(false);

  useEffect(() => {
    if (club) {
      setForm({
        name: club.name || "",
        abbreviation: club.abbreviation || "",
        country:
          typeof club.country === "object"
            ? club.country.name || ""
            : club.country || "",
        city: club.city || "",
        logo: club.logo || "",
        leagueId: club.leagueId || "",
      });
    }
  }, [club]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedClub = {
      ...club,
      name: form.name,
      abbreviation: form.abbreviation,
      country: form.country,
      city: form.city,
      logo: form.logo,
      leagueId: Number(form.leagueId),
    };

    dispatch(updateClub(updatedClub));
    setDone(true);
  };

  if (done) {
    return <Navigate to="/clubs" />;
  }

  if (!club) {
    return (
      <div className="container">
        <h1 className="page-title">Club introuvable</h1>
        <Link to="/clubs" className="btn btn-bleu">
          ← Retour aux clubs
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">Modifier le club</h1>

      <Link
        to="/clubs"
        className="btn btn-bleu"
        style={{ marginBottom: "15px" }}
      >
        ← Retour aux clubs
      </Link>

      <form className="form edit-club-form" onSubmit={handleSubmit}>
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
          maxLength="4"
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

        <label>Logo (lien d'une image, facultatif)</label>
        <input
          type="text"
          name="logo"
          placeholder="https://..."
          value={form.logo}
          onChange={handleChange}
        />

        <label>Championnat</label>
        <select
          name="leagueId"
          value={form.leagueId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choisir un championnat --</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="btn btn-or"
          style={{ marginTop: "20px" }}
        >
          Enregistrer
        </button>
      </form>
    </div>
  );
}

export default EditClub;
