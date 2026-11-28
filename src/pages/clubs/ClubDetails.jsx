
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ClubDetails() {
  const location = useLocation();

  const id = location.pathname.split("/")[2];

  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  const players = useSelector((state) => state.player.players);
  const matchs = useSelector((state) => state.match.matchs);

  
  const club = clubs.find((c) => String(c.id) === String(id));

  if (!club) {
    return (
      <div className="container">
        <h1 className="page-title">Club introuvable</h1>

        <Link to="/clubs" className="btn btn-bleu">
          ← Retour aux clubs
        </Link>
      </div>
    );
  }

 
  const league = leagues.find(
    (l) => String(l.id) === String(club.leagueId)
  );

 
  const clubPlayers = players.filter(
    (p) => String(p.clubId) === String(club.id)
  );

  
  const playedMatchs = matchs.filter(
    (m) =>
      (m.status === "Terminé" || m.status === "Finished") &&
      (
        String(m.homeClubId) === String(club.id) ||
        String(m.awayClubId) === String(club.id)
      )
  );


  const wonMatchs = playedMatchs.filter((m) => {
    if (String(m.homeClubId) === String(club.id)) {
      return Number(m.homeScore) > Number(m.awayScore);
    }

    return Number(m.awayScore) > Number(m.homeScore);
  });

  return (
    <div className="container">

      <h1 className="page-title">Détails du club</h1>

      <Link to="/clubs" className="btn btn-bleu">
        ← Retour aux clubs
      </Link>

   
      <div className="cards-grid" style={{ marginTop: "25px" }}>

        <div className="card">
          <h3>{clubPlayers.length}</h3>
          <p>Joueurs</p>
        </div>

        <div className="card">
          <h3>{playedMatchs.length}</h3>
          <p>Matchs joués</p>
        </div>

        <div className="card">
          <h3>{wonMatchs.length}</h3>
          <p>Matchs gagnés</p>
        </div>

      </div>

     
      <div
        className="card"
        style={{
          marginTop: "25px",
          maxWidth: "600px",
          textAlign: "center"
        }}
      >

        {club.logo ? (
          <img
            src={club.logo}
            alt={club.name}
            style={{
              width: "130px",
              height: "130px",
              objectFit: "contain",
              marginBottom: "15px"
            }}
          />
        ) : (
          <div
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "#e5e5e5",
              color: "#101c35",
              fontSize: "25px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "auto"
            }}
          >
            {club.abbreviation || club.name.substring(0, 3)}
          </div>
        )}

        <h2>{club.name}</h2>

        <p>
          <strong>Abréviation :</strong>{" "}
          {club.abbreviation || "Non disponible"}
        </p>

        <p>
          <strong>Pays :</strong>{" "}
          {typeof club.country === "object"
            ? club.country?.name || "Non disponible"
            : club.country || "Non disponible"}
        </p>

        <p>
          <strong>Ville :</strong>{" "}
          {club.city || "Non disponible"}
        </p>

        <p>
          <strong>Championnat :</strong>{" "}
          {league ? league.name : "Non défini"}
        </p>

      </div>

    
      <h2
        className="page-title"
        style={{ marginTop: "35px", fontSize: "22px" }}
      >
        Joueurs du club
      </h2>

      <div className="cards-grid">

        {clubPlayers.map((player) => (
          <div className="card" key={player.id}>

            {player.photo && (
              <img
                src={player.photo}
                alt={player.name}
                style={{
                  width: "90px",
                  height: "90px",
                  objectFit: "cover",
                  borderRadius: "50%"
                }}
              />
            )}

            <h3>{player.name}</h3>

            <p>Numéro : {player.number || "-"}</p>

            <p>Poste : {player.position || "-"}</p>

            <div className="card-buttons">
              <Link
                to={"/players/" + player.id}
                className="btn btn-or"
              >
                Détails
              </Link>
            </div>

          </div>
        ))}

      </div>

      {clubPlayers.length === 0 && (
        <p>Ce club n'a pas encore de joueurs.</p>
      )}

    </div>
  );
}

export default ClubDetails;
