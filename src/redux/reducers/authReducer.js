
import {
  REGISTER,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT
} from "../actions/types";

// Récupérer les données sauvegardées
const getSavedAuth = () => {
  try {
    const savedAuth = localStorage.getItem("authData");

    if (savedAuth) {
      const data = JSON.parse(savedAuth);

      return {
        isAuthenticated: data.isAuthenticated || false,
        user: data.user || null,
        users: data.users || [],
        error: null
      };
    }
  } catch (error) {
    console.log("Erreur localStorage:", error);
  }

  return {
    isAuthenticated: false,
    user: null,
    users: [],
    error: null
  };
};

const initialState = getSavedAuth();

const authReducer = (state = initialState, action) => {
  let newState;

  switch (action.type) {

    case REGISTER:
      newState = {
        ...state,
        users: [...state.users, action.payload],
        error: null
      };
      break;

    case LOGIN_SUCCESS:
      newState = {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        error: null
      };
      break;

    case LOGIN_FAIL:
      newState = {
        ...state,
        error: "Login ou mot de passe incorrect"
      };
      break;

    case LOGOUT:
      newState = {
        ...state,
        isAuthenticated: false,
        user: null,
        error: null
      };
      break;

    default:
      return state;
  }

  localStorage.setItem("authData", JSON.stringify(newState));

  return newState;
};

export default authReducer;
