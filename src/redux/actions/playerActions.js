
import {
  ADD_PLAYER,
  UPDATE_PLAYER,
  DELETE_PLAYER
} from "./types";

export const addPlayer = (player) => ({
  type: ADD_PLAYER,
  payload: player
});

export const updatePlayer = (player) => ({
  type: UPDATE_PLAYER,
  payload: player
});

export const deletePlayer = (id) => ({
  type: DELETE_PLAYER,
  payload: id
});

export const fetchPlayers = () => {
  return async (dispatch, getState) => {
    const CACHE_KEY = "fifa_players";

    try {
      const savedPlayers = localStorage.getItem(CACHE_KEY);

      if (savedPlayers) {
        dispatch({
          type: "SET_PLAYERS",
          payload: JSON.parse(savedPlayers)
        });

        console.log("Players affichés depuis le cache");
      }
    } catch (error) {
      console.log("Cache Players Error:", error);
    }

    try {
      const clubs = getState().club.clubs;
      console.log("NUMBER OF CLUBS:", clubs.length);
console.log("FIRST CLUB:", clubs[0]);
      if (!clubs || clubs.length === 0) {
        console.log("Aucun club disponible");
        return;
      }

      const requests = clubs
        .filter((club) => club.id && club.leagueCode)
        .map(async (club) => {
          try {
            const response = await fetch(
              `https://worldcup26.ir/get/soccer/${club.leagueCode}/clubs/${club.id}`
            );

            if (!response.ok) {
              return [];
            }

            const data = await response.json();

            const roster =
              data.roster ||
              data.team?.roster ||
              data.club?.roster ||
              [];

            if (!Array.isArray(roster)) {
              return [];
            }

            return roster.map((item, index) => ({
              id: String(item.id || `${club.id}-${index}`),

              name:
                item.fullName ||
                item.displayName ||
                item.name ||
                "Unknown Player",

              country:
  item.citizenship ||
  item.country ||
  item.nationality ||
  "Unknown",

position:
  item.position?.displayName ||
  item.position?.name ||
  item.position ||
  item.positionName ||
  "Unknown",
              number:
                item.jersey ||
                item.jerseyNumber ||
                item.number ||
                0,

              clubId: club.id,

              photo:
                item.photo ||
                item.image ||
                item.headshot?.href ||
                item.headshot?.url ||
                item.athlete?.headshot?.href ||
                item.athlete?.image ||
                item.images?.[0]?.href ||
                item.images?.[0]?.url ||
                "",

              matchesPlayed: item.matchesPlayed || 0,
              goals: item.goals || 0,
              status: "Active"
            }));

          } catch (error) {
            console.log("Erreur club:", club.name, error);
            return [];
          }
        });

      const results = await Promise.all(requests);

      const allPlayers = results.flat();

      console.log("Total Players:", allPlayers.length);

      if (allPlayers.length > 0) {
        dispatch({
          type: "SET_PLAYERS",
          payload: allPlayers
        });

        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify(allPlayers)
        );
      }

    } catch (error) {
      console.log("API Players Error:", error);
    }
  };
};
