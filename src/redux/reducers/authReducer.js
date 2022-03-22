import { authActionType } from "../constant/authActionType";
import initialState from "./initialState";

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const authReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case authActionType.USER_SIGNIN_REQUEST:
      return (state = { ...state, loading: true, authenticating: true });

    case authActionType.USER_SIGNIN_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        authenticating: false,
        token: payload.token,
        user: payload.data,
        error: null,
        reload: true,
      });

    case authActionType.USER_SIGNIN_FAILED:
      return (state = {
        ...state,
        loading: false,
        authenticating: false,
        error: payload.error,
      });

    default:
      return state;
  }
};
