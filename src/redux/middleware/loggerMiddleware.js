
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Action:", action.type);

  const protectedActions = [
    "ADD_LEAGUE",
    "DELETE_LEAGUE",
    "UPDATE_LEAGUE",

    "ADD_CLUB",
    "DELETE_CLUB",
    "UPDATE_CLUB",

    "ADD_PLAYER",
    "DELETE_PLAYER",
    "UPDATE_PLAYER",

    "ADD_MATCH",
    "DELETE_MATCH",
    "UPDATE_MATCH"
  ];

  const isAuthenticated = store.getState().auth.isAuthenticated;

  if (!isAuthenticated && protectedActions.includes(action.type)) {
    console.log("Utilisateur non connecté");
    return;
  }

  return next(action);
};

export default loggerMiddleware;
