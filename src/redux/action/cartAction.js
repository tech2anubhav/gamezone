import { cartActionType } from "../constant/cartActionType";

export const addToCart = (item) => async (dispatch) => {
  dispatch({ type: cartActionType.ADD_TO_CART, payload: { item } });
};

export const removeFromCart = (cart_item_id) => async (dispatch) => {
  dispatch({
    type: cartActionType.REMOVE_FROM_CART,
    payload: { cart_item_id },
  });
};

export const UpdateCartItem = (item, keys, values) => async (dispatch) => {
  keys.forEach((key, index) => {
    item[key] = values[index];
  });
  dispatch({
    type: cartActionType.UPDATE_IN_CART,
    payload: { item },
  });
};
