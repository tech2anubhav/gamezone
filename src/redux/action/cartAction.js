import { toast } from "react-toastify";
import { postData } from "../../config";
import { cartActionType } from "../constant/cartActionType";

export const updateInCart = (cartId, items, token) => async (dispatch) => {
  if (token && cartId) {
    dispatch({ type: cartActionType.UPDATE_USER_CART_REQUEST });
    const response = await postData("userCart/updateCart", {
      cartId: cartId,
      items: JSON.stringify(items),
    });
    if (response?.status === 200) {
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
