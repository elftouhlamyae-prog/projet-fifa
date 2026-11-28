
import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchClubs } from "../../redux/actions/clubActions";
import "../../styles/clubs.css";

const PAR_PAGE = 12;

function Clubs() {
  const dispatch = useDispatch();

  const clubs = useSelector((state) => state.club.clubs);
  const players = useSelector((state) => state.player.players);
  const leagues = useSelector((state) => state.league.leagues);

  const [search, setSearch] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [minPlayers, setMinPlayers] = useState(0);
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);


  useEffect(() => {
    if (clubs.length === 0) {
      dispatch(fetchClubs());
    }
  }, [dispatch, clubs.length]);

  
  const change = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  
  const countPlayers = (clubId) => {
    return players.filter(
      (p) => String(p.clubId) === String(clubId)
    ).length;
  };

 
  const list = useMemo(() => {
    return clubs
      .filter((club) => {
        const clubName = (club.name || "").toLowerCase();

        const matchesSearch = clubName.includes(search.toLowerCase());

        const matchesLeague =
          leagueId === "" ||
          String(club.leagueId) === String(leagueId);

        const matchesPlayers =
          countPlayers(club.id) >= Number(minPlayers);

        return matchesSearch && matchesLeague && matchesPlayers;
      })
      .sort((a, b) =>
        order === "asc"
          ? (a.name || "").localeCompare(b.name || "")
          : (b.name || "").localeCompare(a.name || "")
      );
  }, [clubs, players, search, leagueId, minPlayers, order]);

  
  const totalPages = Math.max(1, Math.ceil(list.length / PAR_PAGE));

  const visible = list.slice(
    (page - 1) * PAR_PAGE,
    page * PAR_PAGE
  );

  return (
    <div className="clubs-page">

      <div className="clubs-header">
        <h1>
          Clubs <span>({list.length})</span>
        </h1>

        <Link to="/addclub" className="btn-gold">
          + Ajouter un club
        </Link>
      </div>

      <div className="clubs-filters">

        <input
          type="text"
          placeholder="Rechercher un club..."
          value={search}
          onChange={change(setSearch)}
        />

        <select value={leagueId} onChange={change(setLeagueId)}>
          <option value="">Tous les championnats</option>

          {leagues.map((league) => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>

        <select
          value={minPlayers}
          onChange={change(setMinPlayers)}
        >
          <option value={0}>Nombre de joueurs : tous</option>
          <option value={1}>Au moins 1 joueur</option>
          <option value={2}>Au moins 2 joueurs</option>
          <option value={3}>Au moins 3 joueurs</option>
        </select>

        <select value={order} onChange={change(setOrder)}>
          <option value="asc">Nom A → Z</option>
          <option value="desc">Nom Z → A</option>
        </select>

      </div>

      <div className="clubs-grid">

        {visible.map((club) => (
          <div className="club-card" key={club.id}>

            <img
              src={club.logo}
              alt={club.name}
              className="club-logo"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${club.name}`;
              }}
            />

            <h3>{club.name}</h3>

            <p>
              {club.country} • {countPlayers(club.id)} joueur(s)
            </p>

            <div className="club-actions">

              <Link
                to={`/clubs/${club.id}/edit`}
                className="btn-outline"
              >
                Modifier
              </Link>

              <Link
                to={`/clubs/${club.id}`}
                className="btn-gold"
              >
                Détails
              </Link>

            </div>

          </div>
        ))}

      </div>

      {visible.length === 0 && (
        <p className="clubs-empty">
          Aucun club trouvé.
        </p>
      )}

      <div className="clubs-pagination">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ← Précédent
        </button>

        <span>
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Suivant →
        </button>

      </div>

    </div>
  );
}

export default Clubs;
