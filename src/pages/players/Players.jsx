
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  deletePlayer,
  fetchPlayers
} from "../../redux/actions/playerActions";
import "../../styles/players.css";

// Récupérer le pays
const getCountry = (player) =>
  player.country ||
  player.citizenship ||
  player.nationality ||
  "";

// Récupérer la position
const getPosition = (player) => {
  const position = player.position;

  if (position && typeof position === "object") {
    return (
      position.displayName ||
      position.name ||
      position.abbreviation ||
      position.shortName ||
      ""
    );
  }

  return position || player.positionName || "";
};

function Players() {
  const dispatch = useDispatch();

  const players = useSelector((state) => state.player.players);
  const clubs = useSelector((state) => state.club.clubs);

  const [loading, setLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(50);

  // Charger les joueurs
  useEffect(() => {
    if (clubs.length === 0 || players.length > 0) return;

    const loadPlayers = async () => {
      setLoading(true);

      try {
        await dispatch(fetchPlayers());
      } catch (error) {
        console.log("Erreur chargement joueurs :", error);
      } finally {
        setLoading(false);
      }
    };

    loadPlayers();
  }, [dispatch, clubs.length, players.length]);

  // Récupérer le club
  const getClub = (clubId) => {
    return clubs.find(
      (club) => String(club.id) === String(clubId)
    );
  };

  // Afficher 50 joueurs
  const visiblePlayers = players.slice(0, visibleCount);

  return (
    <div className="players-page">

    
      <div className="players-header">
        <div>
          <span className="players-subtitle">
            FIFA MANAGEMENT
          </span>

          <h1>
            FIFA <span>PLAYERS</span>
          </h1>

          <p>Découvrez et gérez tous les joueurs</p>

          <h3>{players.length} Joueur(s)</h3>
        </div>

        <Link to="/addplayer" className="btn-gold">
          + Ajouter un joueur
        </Link>
      </div>

      
      {loading ? (
        <p className="players-empty">
          Chargement des joueurs...
        </p>
      ) : (
        <>
          <div className="players-grid">

            {visiblePlayers.map((player, index) => {
              const club = getClub(player.clubId);

              const photo =
                player.photo ||
                player.image ||
                player.img ||
                "";

              const country = getCountry(player) || "Non défini";
              const position = getPosition(player) || "Non définie";

              return (
                <div
                  className="player-card"
                  key={player.id ?? `player-${index}`}
                >

                 
                  
                  <div className="player-photo">
                    {photo ? (
                      <img
                        src={photo}
                        alt={player.name || "Joueur"}
                        loading="lazy"
                      />
                    ) : (
                      <div className="player-photo-fallback">
                        {player.name?.charAt(0) || "?"}
                      </div>
                    )}
                  </div>

                  <div className="player-card-info">

                    <h2>{player.name}</h2>

                    <p>
                      <strong>Club :</strong>{" "}
                      {club?.name || "Sans club"}
                    </p>

                    <p>
                      <strong>Pays :</strong> {country}
                    </p>
                      <p>
                      <strong>Numéro :</strong> {player.number || "--"}
                     </p>
                    <p>
                      <strong>Position :</strong> {position}
                    </p>

                  </div>

                 
                  <div className="player-actions">

                    <Link
                      to={`/players/${player.id}`}
                      className="btn-outline"
                    >
                      Détails
                    </Link>

                    <Link
                      to={`/players/${player.id}/edit`}
                      className="btn-gold"
                    >
                      Modifier
                    </Link>

                    <button
                      type="button"
                      className="player-delete-btn"
                      onClick={() => {
                        if (
                          window.confirm(
                            "Voulez-vous supprimer ce joueur ?"
                          )
                        ) {
                          dispatch(deletePlayer(player.id));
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

      
          {players.length === 0 && (
            <p className="players-empty">
              Aucun joueur disponible.
            </p>
          )}

         
          {visibleCount < players.length && (
            <div className="players-pagination">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((previous) => previous + 50)
                }
              >
                Voir plus
              </button>
            </div>
          )}

        </>
      )}

    </div>
  );
}

export default Players;
