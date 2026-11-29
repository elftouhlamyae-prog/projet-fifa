import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { register } from "../redux/actions/authActions";
import { FaFutbol } from "react-icons/fa";
import "../styles/auth.css";

function Register() {
  const dispatch = useDispatch();

  const users = useSelector((state) => state.auth.users);

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return <Navigate to="/login" replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setMessage("Les mots de passe ne sont pas identiques");
      return;
    }

    const exists = users.find((u) => u.username === form.username);
    if (exists) {
      setMessage("Ce nom d'utilisateur existe déjà");
      return;
    }

    const newUser = {
      nom: form.nom,
      prenom: form.prenom,
      username: form.username,
      email: form.email,
      password: form.password,
    };
    dispatch(register(newUser));

    setDone(true);
  };

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1 className="auth-logo">
          <FaFutbol /> FIFA
        </h1>
        <h2>Inscription</h2>

        <label>Nom</label>
        <input type="text" name="nom" value={form.nom} onChange={handleChange} required />

        <label>Prénom</label>
        <input type="text" name="prenom" value={form.prenom} onChange={handleChange} required />

        <label>Nom d'utilisateur</label>
        <input type="text" name="username" value={form.username} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Mot de passe</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        <label>Confirmation du mot de passe</label>
        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />

        
        {message && <p className="error">{message}</p>}

        <button type="submit" className="btn btn-or">
          S'inscrire
        </button>

        <p className="auth-link">
          <Link to="/login">Vous avez déjà un compte ? Connectez-vous</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;