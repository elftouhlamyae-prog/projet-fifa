
const initialState = {
  clubs: []
};

function clubReducer(state = initialState, action) {
  switch (action.type) {

    case "SET_CLUBS":
      return {
        ...state,
        clubs: action.payload
      };

    case "ADD_CLUB":
      return {
        ...state,
        clubs: [...state.clubs, action.payload]
      };

    case "DELETE_CLUB":
      return {
        ...state,
        clubs: state.clubs.filter(
          club => String(club.id) !== String(action.payload)
        )
      };

    case "UPDATE_CLUB":
      return {
        ...state,
        clubs: state.clubs.map(club =>
          String(club.id) === String(action.payload.id)
            ? action.payload
            : club
        )
      };

    default:
      return state;
  }
}

export default clubReducer;
