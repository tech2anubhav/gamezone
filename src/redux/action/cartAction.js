import { toast } from "react-toastify";
import { postData } from "../../config";
import { cartActionType } from "../constant/cartActionType";

export const addToCart = (cartId, items, token) => async (dispatch) => {
  if (token && cartId) {
    dispatch({ type: cartActionType.UPDATE_USER_CART_REQUEST });
    const response = await postData("userCart/updateCart", {
      cartId: cartId,
      items: JSON.stringify(items),
    });
    console.log(response);
    if (response.status === 200) {
      dispatch({ type: cartActionType.UPDATE_USER_CART_SUCCESS });
      dispatch({ type: cartActionType.ADD_TO_CART, payload: { items } });
    } else {
      toast.error(response.error);
      dispatch({
        type: cartActionType.UPDATE_USER_CART_FAILED,
        payload: response.error,
      });
    }
  } else
    dispatch({
      type: cartActionType.ADD_TO_CART,
      payload: { items },
    });
};

export const removeFromCart = (cart_item_id) => async (dispatch) => {
  dispatch({
    type: cartActionType.REMOVE_FROM_CART,
    payload: { cart_item_id },
  });
};
