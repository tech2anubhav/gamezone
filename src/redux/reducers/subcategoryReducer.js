import { subcategoryActionType } from "../constant/subcategoryActionType";
const initialState = { loading: false };

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const subcategoryReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case subcategoryActionType.GET_SUBCATEGORY_REQUEST:
      return (state = { ...state, loading: true });

    case subcategoryActionType.GET_SUBCATEGORY_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        data: payload.data,
        error: null,
      });

    case subcategoryActionType.GET_SUBCATEGORY_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
