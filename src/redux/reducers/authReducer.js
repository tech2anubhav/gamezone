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

    case authActionType.UPDATE_USER_IMAGE_REQUEST:
      return (state = {
        ...state,
      });

    case authActionType.UPDATE_USER_IMAGE_SUCCESS:
      state.user.picture = payload.newImage;
      return (state = {
        ...state,
      });

    case authActionType.UPDATE_USER_PROFILE_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.UPDATE_USER_PROFILE_SUCCESS:
      state.user.firstName = payload.user.firstName;
      state.user.lastName = payload.user.lastName;
      state.user.email = payload.user.email;
      state.user.phone = payload.user.phone;
      state.user.password = payload.user.password;
      return (state = {
        ...state,
        loading: false,
        error: null,
      });

    case authActionType.UPDATE_USER_PROFILE_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    default:
      return state;
  }
};
