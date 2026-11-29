import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../redux/actions/authActions";
import { FaFutbol } from "react-icons/fa";
import "../styles/auth.css";

function Login( ) {
  const dispatch = useDispatch();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const error = useSelector((state) => state.auth.error);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(username, password));
  };

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1 className="auth-logo">
          <FaFutbol /> FIFA
        </h1>
        <h2>Connexion</h2>

        <label>Nom d'utilisateur</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        
        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn btn-or">
          Se connecter
        </button>

        <p className="auth-link">
          <Link to="/register">
            Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;