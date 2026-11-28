
import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";

import leagueReducer from "./reducers/leagueReducer";
import clubReducer from "./reducers/clubReducer";
import playerReducer from "./reducers/playerReducer";
import matchReducer from "./reducers/matchReducer";
import authReducer from "./reducers/authReducer";

const rootReducer = combineReducers({
  league: leagueReducer,
  club: clubReducer,
  player: playerReducer,
  match: matchReducer,
  auth: authReducer
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
