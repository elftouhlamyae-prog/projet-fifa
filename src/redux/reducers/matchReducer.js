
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
