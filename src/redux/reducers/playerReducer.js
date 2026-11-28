
const initialState = {
  players: []
};

const playerReducer = (state = initialState, action) => {
  switch (action.type) {

    case "SET_PLAYERS":
      return {
        ...state,
        players: action.payload
      };

    case "ADD_PLAYER":
      return {
        ...state,
        players: [...state.players, action.payload]
      };

    case "DELETE_PLAYER":
      return {
        ...state,
        players: state.players.filter(
          (player) => String(player.id) !== String(action.payload)
        )
      };

    case "UPDATE_PLAYER":
      return {
        ...state,
        players: state.players.map((player) =>
          String(player.id) === String(action.payload.id)
            ? action.payload
            : player
        )
      };

    default:
      return state;
  }
};

export default playerReducer;
