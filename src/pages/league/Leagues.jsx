import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchLeagues, deleteLeague } from "../../redux/actions/leagueActions";
import "../../styles/leagues.css";
function Leagues() {
  const dispatch = useDispatch();

  const leagues = useSelector((state) => state.league.leagues);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("all");
  const [sort, setSort] = useState("name-asc");

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  const countries = [...new Set(leagues.map((l) => l.country))];

  let result = leagues.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  if (country !== "all") {
    result = result.filter((l) => l.country === country);
  }

  
  if (sort === "name-asc") {
    result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "name-desc") {
    result = [...result].sort((a, b) => b.name.localeCompare(a.name));
  }

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce championnat ?")) {
      dispatch(deleteLeague(id));
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Championnats</h1>

      <p>Nombre total des championnats : {leagues.length}</p>

      {isAuthenticated ? (
        <Link to="/addLeague" className="btn btn-or" style={{ marginTop: "10px" }}>
          + Ajouter un championnat
        </Link>
      ) : (
        <p style={{ marginTop: "10px" }}>
          <Link to="/login" className="btn btn-bleu">
            Connectez-vous pour gérer les championnats
          </Link>
        </p>
      )}

     
      <div className="filters">
        <input
          type="text"
          placeholder="Rechercher un championnat..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="all">Tous les pays</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name-asc">Nom (A → Z)</option>
          <option value="name-desc">Nom (Z → A)</option>
        </select>
      </div>

      
      <div className="cards-grid">
        {result.map((league) => (
          <div className="card" key={league.id}>
            <h3>{league.name}</h3>
            <p>Pays : {league.country}</p>
            <p>Season: {typeof league.season === "object" && league.season !== null
  ? league.season.display_name || league.season.year
  : league.season}</p>

            <div className="card-buttons">
              <Link to={"/leagues/" + league.id} className="btn btn-or">
                Détails
              </Link>

              {isAuthenticated && (
                <>
                  <Link to={"/leagues/" + league.id + "/edit"} className="btn btn-bleu">
                    Modifier
                  </Link>
                  <button className="btn btn-rouge" onClick={() => handleDelete(league.id)}>
                    Supprimer
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {result.length === 0 && <p>Chargement des championnat ...</p>}
    </div>
  );
}

export default Leagues;