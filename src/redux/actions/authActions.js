
import {
  REGISTER,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT
} from "./types";

export const register = (user) => ({
  type: REGISTER,
  payload: user
});

export const login = (username, password) => {
  return (dispatch, getState) => {
    const users = getState().auth.users;

    const foundUser = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    if (foundUser) {
      dispatch({
        type: LOGIN_SUCCESS,
        payload: foundUser
      });
    } else {
      dispatch({
        type: LOGIN_FAIL
      });
    }
  };
};

export const logout = () => ({
  type: LOGOUT
});
