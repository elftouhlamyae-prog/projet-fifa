
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { addPlayer } from "../../redux/actions/playerActions";
import "../../styles/players.css";

function AddPlayer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const clubs = useSelector((state) => state.club.clubs);

  const [form, setForm] = useState({
    name: "",
    country: "",
    position: "",
    number: "",
    clubId: "",
    photo: "",
    matchesPlayed: "",
    goals: "",
    status: "Active"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const player = {
      id: Date.now().toString(),
      name: form.name,
      country: form.country,
      position: form.position,
      number: Number(form.number),
      clubId: form.clubId,
      photo: form.photo,
      matchesPlayed: Number(form.matchesPlayed),
      goals: Number(form.goals),
      status: form.status
    };

    dispatch(addPlayer(player));
    navigate("/players");
  };

  return (
    <div className="container">
      <h1 className="page-title">Ajouter un joueur</h1>

      <Link to="/players" className="btn btn-bleu">
        ← Retour aux joueurs
      </Link>

      <form
        className="form add-match-form"
        onSubmit={handleSubmit}
      >
        <label>Nom du joueur</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nom complet"
          required
        />

        <label>Pays d'origine</label>
        <input
          type="text"
          name="country"
          value={form.country}
          onChange={handleChange}
          placeholder="Pays"
          required
        />

        <label>Position</label>
        <select
          name="position"
          value={form.position}
          onChange={handleChange}
          required
        >
          <option value="">Choisir une position</option>
          <option value="Goalkeeper">Goalkeeper</option>
          <option value="Defender">Defender</option>
          <option value="Midfielder">Midfielder</option>
          <option value="Forward">Forward</option>
        </select>

        <label>Numéro du joueur</label>
        <input
          type="number"
          name="number"
          min="1"
          max="99"
          value={form.number}
          onChange={handleChange}
          required
        />

        <label>Club</label>
        <select
          name="clubId"
          value={form.clubId}
          onChange={handleChange}
          required
        >
          <option value="">Choisir un club</option>
          {clubs.map((club) => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}
        </select>

        <label>Photo du joueur (URL)</label>
        <input
          type="text"
          name="photo"
          value={form.photo}
          onChange={handleChange}
          placeholder="https://..."
        />

        <label>Nombre de matchs joués</label>
        <input
          type="number"
          name="matchesPlayed"
          min="0"
          value={form.matchesPlayed}
          onChange={handleChange}
          required
        />

        <label>Nombre de buts</label>
        <input
          type="number"
          name="goals"
          min="0"
          value={form.goals}
          onChange={handleChange}
          required
        />

        <label>Statut</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Currently Playing</option>
          <option value="Retired">Retired</option>
        </select>

        <button type="submit" className="btn btn-or">
          Ajouter le joueur
        </button>
      </form>
    </div>
  );
}

export default AddPlayer;
