import { combineReducers } from "redux";
import leagueReducer from "./leagueReducer";
import clubReducer from "./clubReducer";
import playerReducer from "./playerReducer";
import matchReducer from "./matchReducer";
import authReducer from "./authReducer";

const rootReducer = combineReducers({
  league: leagueReducer,
  club: clubReducer,
  player: playerReducer,
  match: matchReducer,
  auth: authReducer,
});

export default rootReducer;