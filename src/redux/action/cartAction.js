import { toast } from "react-toastify";
import { postData } from "../../config";
import { cartActionType } from "../constant/cartActionType";

const calculateAmount = (items) => {
  let totalAmount = 0;
  let discount = 0;
  let price = 0;
  for (let i = 0; i < items?.length; i++) {
    totalAmount +=
      (items[i].product.offer > 0
        ? items[i].product.offer
        : items[i].product.rentamt) *
      items[i].duration *
      (items[i].player ? items[i].player : items[i].cart_quantity);

    discount +=
      (items[i].product.rentamt - items[i].product.offer) *
      items[i].duration *
      (items[i].player ? items[i].player : items[i].cart_quantity);

    price +=
      items[i].product.rentamt *
      items[i].duration *
      (items[i].player ? items[i].player : items[i].cart_quantity);
  }

  return { totalAmount: totalAmount, discount: discount, price: price };
};

export const updateInCart = (cartId, items, token) => async (dispatch) => {
  const { totalAmount, discount, price } = calculateAmount(items);
  if (token && cartId) {
    dispatch({ type: cartActionType.UPDATE_USER_CART_REQUEST });
    const response = await postData("userCart/updateCart", {
      cartId: cartId,
      items: JSON.stringify(items),
    });
    if (response?.status === 200) {
      dispatch({ type: cartActionType.UPDATE_USER_CART_SUCCESS });
      dispatch({
        type: cartActionType.ADD_TO_CART,
        payload: { items, totalAmount, discount, price },
      });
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
      payload: { items, totalAmount, discount, price },
    });
};
