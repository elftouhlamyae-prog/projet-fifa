
import {
  ADD_CLUB,
  UPDATE_CLUB,
  DELETE_CLUB
} from "./types";

export const addClub = (club) => ({
  type: ADD_CLUB,
  payload: club
});

export const updateClub = (club) => ({
  type: UPDATE_CLUB,
  payload: club
});

export const deleteClub = (id) => ({
  type: DELETE_CLUB,
  payload: id
});

export const fetchClubs = () => {
  return async (dispatch, getState) => {
    try {
      const leagues = getState().league.leagues;

      let allClubs = [];

      for (const league of leagues) {
        const leagueCode = league.slug || league.abbreviation || league.id;

        if (!leagueCode) continue;

        const response = await fetch(
          `https://worldcup26.ir/get/soccer/${leagueCode}/clubs`
        );

        if (!response.ok) {
          console.log("Clubs indisponibles pour:", league.name);
          continue;
        }

        const data = await response.json();

        const clubsData = Array.isArray(data)
          ? data
          : data.clubs || data.data || data.items || [];

        const clubs = clubsData.map((item, index) => ({
          id: item.id || `${league.id}-${index}`,
          name:
            item.name ||
            item.displayName ||
            item.team?.name ||
            "Unknown Club",

          logo:
            item.logo ||
            item.badge ||
            item.team?.logo ||
            (item.logos && item.logos[0]
              ? item.logos[0].href
              : ""),

          country:
            item.country ||
            item.team?.country ||
            league.country ||
            "Unknown",

          leagueId: league.id,
          leagueName: league.name,
          leagueCode: leagueCode
        }));

        allClubs = [...allClubs, ...clubs];
      }

      dispatch({
        type: "SET_CLUBS",
        payload: allClubs
      });

    } catch (error) {
      console.log("API Clubs Error:", error);
    }
  };
};
