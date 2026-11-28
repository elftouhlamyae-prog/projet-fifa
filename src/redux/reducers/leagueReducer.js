
const initialState = {
  leagues: []
};

function leagueReducer(state = initialState, action) {
  switch (action.type) {

    case "SET_LEAGUES":
      return {
        ...state,
        leagues: action.payload
      };

    case "ADD_LEAGUE":
      return {
        ...state,
        leagues: [...state.leagues, action.payload]
      };

    case "DELETE_LEAGUE":
      return {
        ...state,
        leagues: state.leagues.filter(
          (league) => league.id !== action.payload
        )
      };

    case "UPDATE_LEAGUE":
      return {
        ...state,
        leagues: state.leagues.map((league) =>
          league.id === action.payload.id
            ? action.payload
            : league
        )
      };

    default:
      return state;
  }
}

export default leagueReducer;
