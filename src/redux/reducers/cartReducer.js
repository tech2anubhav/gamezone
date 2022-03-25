import { cartActionType } from "../constant/cartActionType";
const initialState = {
  loading: false,
  items: JSON.parse(localStorage.getItem("cart"))?.items || [],
  cartId: JSON.parse(localStorage.getItem("cart"))?.cartId || null,
};

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const cartReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case cartActionType.GET_USER_CART_REQUEST:
      return (state = { ...state, loading: true });

    case cartActionType.GET_USER_CART_SUCCESS:
      let items = payload?.cart?.items
        ? [...payload.cart.items, ...state.items]
        : [...state.items];
      let cartId = payload.cart.cartId;
      let loading = false;
      let error = null;

      state = { cartId, items, loading, error };
      localStorage.setItem("cart", JSON.stringify(state));
      return (state = {
        ...state,
      });

    case cartActionType.GET_USER_CART_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    case cartActionType.ADD_TO_CART:
      state = { ...state, items: payload.items };

      localStorage.setItem("cart", JSON.stringify(state));
      return state;

    case cartActionType.REMOVE_FROM_CART:
      state.items = state?.items?.filter(
        (item) => item.cart_item_id !== payload.cart_item_id
      );
      localStorage.setItem("cart", JSON.stringify(state));
      return state;

    case cartActionType.UPDATE_USER_CART_REQUEST:
      return (state = { ...state, loading: true });

    case cartActionType.UPDATE_USER_CART_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        error: null,
      });

    case cartActionType.UPDATE_USER_CART_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
