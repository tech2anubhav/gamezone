import { cartActionType } from "../constant/cartActionType";
const initialState = {
  loading: false,
  items: JSON.parse(localStorage.getItem("cart"))?.items || [],
};

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const cartReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case cartActionType.ADD_TO_CART:
      state.items.push(payload.item);
      localStorage.setItem("cart", JSON.stringify(state));
      return (state = { ...state });

    case cartActionType.REMOVE_FROM_CART:
      state.items = state?.items?.filter(
        (item) => item.cart_item_id !== payload.cart_item_id
      );
      localStorage.setItem("cart", JSON.stringify(state));
      return (state = { ...state });

    case cartActionType.UPDATE_IN_CART:
      let items = [];
      for (let i = 0; i < state.items.length; i++) {
        if (payload.item.cart_item_id === state.items[i].cart_item_id)
          items[i] = payload.item;
        else items[i] = state.items[i];
      }
      state.items = items;
      localStorage.setItem("cart", JSON.stringify(state));
      return (state = { ...state });

    case cartActionType.GET_CART_REQUEST:
      return (state = { ...state, loading: true });

    case cartActionType.GET_CART_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        items: payload.data ? payload.data : [],
        error: null,
      });

    case cartActionType.GET_CART_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
