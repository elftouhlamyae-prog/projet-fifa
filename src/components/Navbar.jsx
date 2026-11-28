
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaFutbol,
  FaHome,
  FaInfoCircle,
  FaTrophy,
  FaShieldAlt,
  FaCalendarAlt,
  FaUsers,
  FaUserCircle,
  FaSignOutAlt
} from "react-icons/fa";

import "../styles/navbar.css";

function Navbar() {

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const user = useSelector(
    (state) => state.auth.user
  );

  return (
    <nav className="navbar">

      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          <FaFutbol />
          <span>FIFA</span>
        </Link>
      </div>

      <div className="navbar-right">

        <Link to="/" className="navbar-link">
          <FaHome />
          <span>Accueil</span>
        </Link>

        <Link to="/about" className="navbar-link">
          <FaInfoCircle />
          <span>À propos</span>
        </Link>

        <Link to="/leagues" className="navbar-link">
          <FaTrophy />
          <span>Championnats</span>
        </Link>

        <Link to="/clubs" className="navbar-link">
          <FaShieldAlt />
          <span>Clubs</span>
        </Link>

        <Link to="/matchs" className="navbar-link">
          <FaCalendarAlt />
          <span>Matchs</span>
        </Link>

        <Link to="/players" className="navbar-link">
          <FaUsers />
          <span>Joueurs</span>
        </Link>

        {isAuthenticated ? (
          <>
            <span className="navbar-link">
              <FaUserCircle />
              <span>{user?.username}</span>
            </span>

            <Link to="/logout" className="navbar-link">
              <FaSignOutAlt />
              <span>Déconnexion</span>
            </Link>
          </>
        ) : (
          <Link to="/login" className="navbar-account">
            <FaUserCircle />
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
