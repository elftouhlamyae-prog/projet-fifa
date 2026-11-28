
const initialState = {
  matchs: []
};

function matchReducer(state = initialState, action) {
  switch (action.type) {
    case "SET_MATCHES":
      return {
        ...state,
        matchs: action.payload
      };

    case "ADD_MATCH":
      return {
        ...state,
        matchs: [...state.matchs, action.payload]
      };

    case "DELETE_MATCH":
      return {
        ...state,
        matchs: state.matchs.filter(
          (match) => String(match.id) !== String(action.payload)
        )
      };

    case "UPDATE_MATCH":
      return {
        ...state,
        matchs: state.matchs.map((match) =>
          String(match.id) === String(action.payload.id)
            ? action.payload
            : match
        )
      };

    default:
      return state;
  }
}

export default matchReducer;


export const addMatch = (match) => ({
  type: "ADD_MATCH",
  payload: match
});

export const deleteMatch = (id) => ({
  type: "DELETE_MATCH",
  payload: id
});

export const updateMatch = (match) => ({
  type: "UPDATE_MATCH",
  payload: match
});


export const fetchMatches = () => {
  return async (dispatch, getState) => {
    try {
      console.log("FETCH MATCHES STARTED");

      const leagues = getState().league.leagues;

      console.log("LEAGUES FOR MATCHES:", leagues);

      if (!leagues || leagues.length === 0) {
        console.log("Aucune ligue disponible");
        return;
      }

      const results = await Promise.all(
        leagues.map(async (league) => {
          const leagueCode =
            league.slug || league.abbreviation || league.id;

          console.log("LEAGUE CODE:", league.name, leagueCode);

          try {
            const response = await fetch(
              `https://worldcup26.ir/get/soccer/${leagueCode}/fixtures?status=all`
            );

            console.log(
              "RESPONSE:",
              league.name,
              response.status
            );

            if (!response.ok) {
              return [];
            }

            const data = await response.json();

            console.log(
              "EVENTS:",
              league.name,
              data.events?.length
            );

            const events = data.events || [];

            const matches = events.slice(0, 10).map((event) => {
              const competition = event.competitions?.[0];

              const competitors =
                competition?.competitors || [];

              const home = competitors.find(
                (team) => team.homeAway === "home"
              );

              const away = competitors.find(
                (team) => team.homeAway === "away"
              );

              if (!home || !away) {
                return null;
              }

              const state = event.status?.type?.state;

              let status = "À venir";

              if (state === "in") {
                status = "En cours";
              } else if (state === "post") {
                status = "Terminé";
              }

              return {
                id: event.id,

                leagueId: league.id,
                leagueName: league.name,
                country: league.country,

                homeClubId: home.id,
                awayClubId: away.id,

                homeClubName:
                  home.team?.displayName || home.team?.name,

                awayClubName:
                  away.team?.displayName || away.team?.name,

                homeScore: Number(home.score || 0),
                awayScore: Number(away.score || 0),

                homeScorers: [],
                awayScorers: [],

                date: event.date
                  ? event.date.slice(0, 10)
                  : "",

                time: event.date
                  ? new Date(event.date).toLocaleTimeString(
                      "fr-FR",
                      {
                        hour: "2-digit",
                        minute: "2-digit"
                      }
                    )
                  : "",

                status,

                duration: 0,

                winner: home.winner
                  ? home.team?.displayName
                  : away.winner
                  ? away.team?.displayName
                  : "Match nul",

                stadium: event.venue?.displayName || ""
              };
            });

            return matches.filter(
              (match) => match !== null
            );

          } catch (error) {
            console.log(
              "ERREUR MATCHES:",
              league.name,
              error
            );

            return [];
          }
        })
      );

      const allMatches = results.flat();

      console.log(
        "TOTAL MATCHES:",
        allMatches.length
      );

      dispatch({
        type: "SET_MATCHES",
        payload: allMatches
      });

    } catch (error) {
      console.log("API MATCHES ERROR:", error);
    }
  };
};
