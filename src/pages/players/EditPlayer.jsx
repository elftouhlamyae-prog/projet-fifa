
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { updatePlayer } from "../../redux/actions/playerActions";
import "../../styles/players.css";

function EditPlayer() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const players = useSelector((state) => state.player.players);
  const clubs = useSelector((state) => state.club.clubs);

  const player = players.find((p) => String(p.id) === String(id));

  const [form, setForm] = useState({
    name: player ? player.name || "" : "",
    country: player ? player.country || "" : "",
    position: player ? player.position || "" : "",
    number: player ? player.number || "" : "",
    clubId: player ? player.clubId || "" : "",
    photo: player ? player.photo || player.image || "" : "",
    matchesPlayed: player ? player.matchesPlayed || 0 : 0,
    goals: player ? player.goals || 0 : 0,
    status: player ? player.status || "Active" : "Active"
  });

  if (!player) {
    return (
      <div className="player-form-container">
        <h2>Player not found</h2>
        <Link to="/players">Back to Players</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedPlayer = {
      ...player,
      id: player.id,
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

    dispatch(updatePlayer(updatedPlayer));
    navigate("/players");
  };

  return (
    <div className="player-form-container">
      <h1>Edit Player</h1>

      <form className="player-form" onSubmit={handleSubmit}>

        <label>Player Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Country</label>
        <input
          type="text"
          name="country"
          value={form.country}
          onChange={handleChange}
          required
        />

        <label>Position</label>
        <select
          name="position"
          value={form.position}
          onChange={handleChange}
          required
        >
          <option value="">Choose Position</option>
          <option value="Goalkeeper">Goalkeeper</option>
          <option value="Defender">Defender</option>
          <option value="Midfielder">Midfielder</option>
          <option value="Forward">Forward</option>
        </select>

        <label>Player Number</label>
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
          <option value="">Choose Club</option>
          {clubs.map((club) => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}
        </select>

        <label>Player Photo URL</label>
        <input
          type="text"
          name="photo"
          value={form.photo}
          onChange={handleChange}
          placeholder="Enter image URL"
        />

        <label>Matches Played</label>
        <input
          type="number"
          name="matchesPlayed"
          min="0"
          value={form.matchesPlayed}
          onChange={handleChange}
        />

        <label>Goals</label>
        <input
          type="number"
          name="goals"
          min="0"
          value={form.goals}
          onChange={handleChange}
        />

        <label>Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Currently Playing</option>
          <option value="Retired">Retired</option>
        </select>

        <button type="submit">Save Changes</button>

        <Link to="/players" className="back-btn">
          Back to Players
        </Link>

      </form>
    </div>
  );
}

export default EditPlayer;
