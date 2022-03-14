import { accessoryActionType } from "../constant/accessoryActionType";
const initialState = { loading: false };

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const accessoryReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case accessoryActionType.GET_ACCESSORY_REQUEST:
      return (state = { ...state, loading: true });

    case accessoryActionType.GET_ACCESSORY_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        data: payload.data,
        error: null,
      });

    case accessoryActionType.GET_ACCESSORY_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
