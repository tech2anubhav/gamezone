import { cartActionType } from "../constant/cartActionType";
const initialState = {
  loading: false,
  items: JSON.parse(localStorage.getItem("cart"))?.items || [],
  cartId: JSON.parse(localStorage.getItem("cart"))?.cartId || null,
  totalAmount: JSON.parse(localStorage.getItem("cart"))?.totalAmount || 0,
  price: JSON.parse(localStorage.getItem("cart"))?.price || 0,
  discount: JSON.parse(localStorage.getItem("cart"))?.discount || 0,
};

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const cartReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case cartActionType.GET_USER_CART_REQUEST:
      return (state = { ...state, loading: true });

    case cartActionType.GET_USER_CART_SUCCESS:
      state = { ...payload.cart, loading: false, error: null };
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
      state = {
        ...state,
        items: payload.items,
        totalAmount: payload.totalAmount,
        price: payload.totalAmount,
        discount: payload.discount,
      };
      alert(payload.totalAmount);
      localStorage.setItem("cart", JSON.stringify(state));
      return state;

    case cartActionType.REMOVE_FROM_CART:
      state = { ...state, items: payload.items };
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
