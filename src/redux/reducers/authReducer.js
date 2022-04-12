import { authActionType } from "../constant/authActionType";
import initialState from "./initialState";

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const authReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case authActionType.TURN_OFF_RELOAD:
      return (state = {
        ...state,
        reload: false,
      });

    case authActionType.USER_REGISTRATION_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        error: null,
        reload: true,
      });

    case authActionType.USER_SIGNIN_REQUEST:
      return (state = { ...state, loading: true });

    case authActionType.USER_SIGNIN_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        authenticating: false,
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
        loading: true,
      });

    case authActionType.UPDATE_USER_IMAGE_SUCCESS:
      state.user.picture = payload.newImage;
      return (state = {
        ...state,
        loading: false,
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

    case authActionType.GET_USER_ADDRESS_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.GET_USER_ADDRESS_SUCCESS:
      state.user.addresses = payload.addresses;
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.GET_USER_ADDRESS_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    case authActionType.ADD_NEW_ADDRESS_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.ADD_NEW_ADDRESS_SUCCESS:
      state.user.addresses.push(payload.newAddress);
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.ADD_NEW_ADDRESS_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    case authActionType.UPDATE_ADDRESS_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.UPDATE_ADDRESS_SUCCESS:
      state.user.addresses.forEach((address, index) => {
        if (address.addressId === payload.address.addressId) {
          state.user.addresses[index] = payload.address;
        }
      });
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.UPDATE_ADDRESS_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    case authActionType.DELETE_ADDRESS_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.DELETE_ADDRESS_SUCCESS:
      state.user.addresses = state.user.addresses.filter(
        (address) => address.addressId !== payload.addressId
      );
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.DELETE_ADDRESS_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    case authActionType.MAKE_DEFAULT_ADDRESS_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.MAKE_DEFAULT_ADDRESS_SUCCESS:
      state.user.addresses.forEach((address, index) => {
        if (address.addressId === payload.addressId) {
          state.user.addresses[index].isDefault = 1;
        } else state.user.addresses[index].isDefault = 0;
      });
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.MAKE_DEFAULT_ADDRESS_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    case authActionType.GET_OTP_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.GET_OTP_SUCCESS:
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.GET_OTP_FAILED:
      return (state = {
        ...state,
        loading: false,
        error: payload.error,
      });

    case authActionType.RESET_OTP:
      return (state = {
        ...state,
        loading: false,
      });

    case authActionType.ADMIN_SIGNIN_REQUEST:
      return (state = {
        ...state,
        loading: true,
      });

    case authActionType.ADMIN_SIGNIN_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        authenticating: false,
        user: payload.data,
        error: null,
        reload: true,
      });

    case authActionType.ADMIN_SIGNIN_FAILED:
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
