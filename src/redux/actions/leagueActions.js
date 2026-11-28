
export const addLeague = (league) => ({
  type: "ADD_LEAGUE",
  payload: league
});

export const deleteLeague = (id) => ({
  type: "DELETE_LEAGUE",
  payload: id
});

export const updateLeague = (league) => ({
  type: "UPDATE_LEAGUE",
  payload: league
});

export const fetchLeagues = () => {
  return async (dispatch) => {
    try {
      const response = await fetch(
        "https://worldcup26.ir/get/soccer/leagues"
      );

      if (!response.ok) {
        throw new Error(
          "Erreur API : " + response.status
        );
      }

      const data = await response.json();

      console.log("API LEAGUES DATA:", data);

      const leaguesData = Array.isArray(data)
        ? data
        : data.leagues ||
          data.data ||
          data.results ||
          [];

      if (!Array.isArray(leaguesData)) {
        throw new Error("Format des championnats invalide");
      }

      const leagues = leaguesData.map((item, index) => {
        const seasonInfo = item.season || item.year;

        const season =
          typeof seasonInfo === "object" && seasonInfo !== null
            ? seasonInfo.display_name ||
              seasonInfo.year ||
              "2026"
            : seasonInfo || "2026";

        return {
          id: item.id || index + 1,

          slug: item.slug || item.abbreviation || item.id,

          name:
            item.name ||
            item.league_name ||
            item.displayName ||
            "Unknown League",

          country:
            typeof item.country === "object" &&
            item.country !== null
              ? item.country.name || "Unknown"
              : item.country || "Unknown",

          season: String(season),
          year: String(season),

          logo:
            item.logo ||
            item.badge ||
            (item.logos && item.logos[0]
              ? item.logos[0].href
              : ""),

          status: "active"
        };
      });

      console.log("Championnats chargés:", leagues.length);

      dispatch({
        type: "SET_LEAGUES",
        payload: leagues
      });

    } catch (error) {
      console.error("API Leagues Error:", error);

      dispatch({
        type: "SET_LEAGUES",
        payload: []
      });
    }
  };
};
