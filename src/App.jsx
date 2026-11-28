
import React, { useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { logout } from "./redux/actions/authActions";
import { fetchLeagues } from "./redux/actions/leagueActions";
import { fetchClubs } from "./redux/actions/clubActions";
import { fetchPlayers } from "./redux/actions/playerActions";
import { fetchMatches } from "./redux/actions/matchActions";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import About from "./pages/About";

import Leagues from "./pages/league/Leagues";
import AddLeague from "./pages/league/AddLeague";
import EditLeague from "./pages/league/EditLeague";
import LeagueDetails from "./pages/league/LeagueDetails";

import Clubs from "./pages/clubs/Clubs";
import AddClub from "./pages/clubs/AddClub";
import EditClub from "./pages/clubs/EditClub";
import ClubDetails from "./pages/clubs/ClubDetails";

import Players from "./pages/players/Players";
import AddPlayer from "./pages/players/AddPlayer";
import EditPlayer from "./pages/players/EditPlayer";
import PlayerDetails from "./pages/players/PlayerDetails";

import Matchs from "./pages/matchs/Matchs";
import MatchDetails from "./pages/matchs/MatchDetails";
import AddMatch from "./pages/matchs/AddMatch";
import EditMatch from "./pages/matchs/EditMatch";

function Logout() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(logout());
  }, [dispatch]);

  return <Navigate to="/" replace />;
}
function App() {
  const location = useLocation();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  useEffect(() => {
  const loadData = async () => {
    try {
      await dispatch(fetchLeagues());
      await dispatch(fetchClubs());
    } catch (error) {
      console.log("Erreur chargement:", error);
    }
  };

  loadData();
}, [dispatch]);

  const hideNavbar =
  location.pathname === "/login" ||
  location.pathname === "/register" ||
  location.pathname === "/logout";

  const Protected = (Component) => {
    return isAuthenticated ? <Component /> : <Navigate to="/login" replace />;
  };

  return (
    <div>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />

        {/* Championnats */}
        <Route path="/leagues" element={<Leagues />} />
        <Route path="/leagues/:id" element={<LeagueDetails />} />

        <Route
          path="/addLeague"
          element={Protected(AddLeague)}
        />

        <Route
          path="/leagues/:id/edit"
          element={Protected(EditLeague)}
        />

        {/* Clubs */}
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:id" element={<ClubDetails />} />

        <Route
          path="/addclub"
          element={Protected(AddClub)}
        />

        <Route
          path="/clubs/:id/edit"
          element={Protected(EditClub)}
        />

        {/* Joueurs */}
        <Route path="/players" element={<Players />} />
        <Route path="/players/:id" element={<PlayerDetails />} />

        <Route
          path="/addplayer"
          element={Protected(AddPlayer)}
        />

        <Route
          path="/players/:id/edit"
          element={Protected(EditPlayer)}
        />

        {/* Matchs */}
        <Route path="/matchs" element={<Matchs />} />
        <Route path="/matchs/:id" element={<MatchDetails />} />

        <Route
          path="/addMatch"
          element={Protected(AddMatch)}
        />

        <Route
          path="/matchs/:id/edit"
          element={Protected(EditMatch)}
        />

      </Routes>
    </div>
  );
}

export default App;
