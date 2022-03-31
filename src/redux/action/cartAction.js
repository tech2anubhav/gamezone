import { toast } from "react-toastify";
import { postData } from "../../config";
import { cartActionType } from "../constant/cartActionType";

const calculateAmount = (items) => {
  let price = 0;
  let discount = 0;
  let totalAmount = 0;
  for (let i = 0; i < items?.length; i++) {
    price +=
      items[i].product.rentamt *
      items[i].duration *
      (items[i].player ? items[i].player : items[i].cart_quantity);

    discount +=
      (items[i].product.rentamt - items[i].product.offer) *
      items[i].duration *
      (items[i].player ? items[i].player : items[i].cart_quantity);

    totalAmount +=
      (items[i].product.offer > 0
        ? items[i].product.offer
        : items[i].product.rentamt) *
      items[i].duration *
      (items[i].player ? items[i].player : items[i].cart_quantity);
  }

  return { price, discount, totalAmount };
};

export const updateInCart = (cartId, items, token) => async (dispatch) => {
  const { price, discount, totalAmount } = calculateAmount(items);

  if (token && cartId) {
    dispatch({ type: cartActionType.UPDATE_USER_CART_REQUEST });

    const response = await postData("userCart/updateCart", {
      cartId: cartId,
      items: JSON.stringify(items),
      price: price,
      discount: discount,
      totalAmount: totalAmount,
    });

    if (response?.status === 200) {
      dispatch({ type: cartActionType.UPDATE_USER_CART_SUCCESS });
      dispatch({
        type: cartActionType.ADD_TO_CART,
        payload: { items, price, discount, totalAmount },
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
      payload: { items, price, discount, totalAmount },
    });
};
