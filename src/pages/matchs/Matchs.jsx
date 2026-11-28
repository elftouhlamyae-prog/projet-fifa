
import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteMatch,
  fetchMatches
} from "../../redux/actions/matchActions";
import "../../styles/matchs.css";

function Matchs() {
  const dispatch = useDispatch();

  const matchs = useSelector((state) => state.match.matchs);
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (leagues.length === 0 || matchs.length > 0) return;

    const loadMatches = async () => {
      setLoading(true);

      try {
        await dispatch(fetchMatches());
      } catch (error) {
        console.log("Erreur chargement matchs :", error);
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, [dispatch, leagues.length, matchs.length]);

  const clubsMap = useMemo(
    () => new Map(clubs.map((club) => [String(club.id), club])),
    [clubs]
  );

  const leaguesMap = useMemo(
    () => new Map(leagues.map((league) => [String(league.id), league])),
    [leagues]
  );

  const filteredMatchs = useMemo(() => {
    return matchs.filter((match) => {
      const home = clubsMap.get(String(match.homeClubId));
      const away = clubsMap.get(String(match.awayClubId));

      const homeName = home?.name || match.homeClubName || "";
      const awayName = away?.name || match.awayClubName || "";

      const text = `${homeName} ${awayName}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (filter === "All" || match.status === filter)
      );
    });
  }, [matchs, clubsMap, search, filter]);

  return (
    <div className="matches-page">

      <div className="matches-header">
        <h1>FIFA MATCHES</h1>
        <p>Découvrez tous les matchs et leurs résultats</p>

        <h3>{filteredMatchs.length} Match(s)</h3>

        <Link to="/addMatch" className="match-add-btn">
          + Ajouter un match
        </Link>
      </div>

      <div className="matches-filters">
        <input
          type="text"
          placeholder="Rechercher un club..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">Tous les matchs</option>
          <option value="À venir">À venir</option>
          <option value="En cours">En cours</option>
          <option value="Terminé">Terminés</option>
        </select>
      </div>

      {loading ? (
        <p className="matches-empty">Chargement des matchs...</p>
      ) : (
        <>
          <div className="matches-grid">

            {filteredMatchs.map((match) => {
              const home = clubsMap.get(String(match.homeClubId));
              const away = clubsMap.get(String(match.awayClubId));
              const league = leaguesMap.get(String(match.leagueId));

              const homeName =
                home?.name || match.homeClubName || "Club domicile";

              const awayName =
                away?.name || match.awayClubName || "Club extérieur";

              const homeLogo = home?.logo || match.homeClubLogo;
              const awayLogo = away?.logo || match.awayClubLogo;

              return (
                <div className="match-card" key={match.id}>

                  <p className="match-league">
                    {league?.name || match.leagueName || "Championnat"}
                  </p>

                  <div className="match-teams">

                    <div className="match-team">
                      {homeLogo ? (
                        <img src={homeLogo} alt={homeName} loading="lazy" />
                      ) : (
                        <div className="match-logo-fallback">
                          {homeName.charAt(0)}
                        </div>
                      )}

                      <h3>{homeName}</h3>
                      <span>Domicile</span>
                    </div>

                    <div className="match-result">
                      {match.status === "À venir" ? (
                        <strong>VS</strong>
                      ) : (
                        <strong>
                          {match.homeScore ?? 0} - {match.awayScore ?? 0}
                        </strong>
                      )}
                    </div>

                    <div className="match-team">
                      {awayLogo ? (
                        <img src={awayLogo} alt={awayName} loading="lazy" />
                      ) : (
                        <div className="match-logo-fallback">
                          {awayName.charAt(0)}
                        </div>
                      )}

                      <h3>{awayName}</h3>
                      <span>Extérieur</span>
                    </div>

                  </div>

                  <div className="match-info">
                    <p>Date : {match.date || "Non définie"}</p>
                    <p>Heure : {match.time || "--:--"}</p>

                    <span className={`match-status ${
                      match.status === "Terminé"
                        ? "finished"
                        : match.status === "En cours"
                        ? "live"
                        : "upcoming"
                    }`}>
                      {match.status}
                    </span>
                  </div>

                  <div className="match-actions">

                    <Link
                      to={`/matchs/${match.id}`}
                      className="match-details-btn"
                    >
                      Détails
                    </Link>

                    <Link
                      to={`/matchs/${match.id}/edit`}
                      className="match-edit-btn"
                    >
                      Modifier
                    </Link>

                    <button
                      className="match-delete-btn"
                      onClick={() => {
                        if (window.confirm("Voulez-vous supprimer ce match ?")) {
                          dispatch(deleteMatch(match.id));
                        }
                      }}
                    >
                      Supprimer
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

          {filteredMatchs.length === 0 && (
            <p className="matches-empty">Chargement des matchs ...</p>
          )}
        </>
      )}

    </div>
  );
}

export default Matchs;
