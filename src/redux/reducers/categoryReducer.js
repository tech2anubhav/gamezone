import { categoryActionType } from "../constant/categoryActionType";
const initialState = { loading: false };

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const categoryReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case categoryActionType.GET_CATEGORY_REQUEST:
      return (state = { ...state, loading: true });

    case categoryActionType.GET_CATEGORY_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        data: payload.data,
        error: null,
      });

    case categoryActionType.GET_CATEGORY_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
