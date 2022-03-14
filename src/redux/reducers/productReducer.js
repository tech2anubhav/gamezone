import { productActionType } from "../constant/productActionType";
const initialState = { loading: false };

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const productReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case productActionType.GET_PRODUCT_REQUEST:
      return (state = { ...state, loading: true });

    case productActionType.GET_PRODUCT_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        data: payload.data,
        error: null,
      });

    case productActionType.GET_PRODUCT_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
