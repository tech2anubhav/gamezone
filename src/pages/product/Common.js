import { updateInCart } from "../../redux/action/cartAction";

export function getCurrentDate() {
  let d = new Date();
  let dd = d.getDate();
  if (dd <= 9) dd = "0" + dd;

  let mm = d.getMonth() + 1;
  if (mm <= 9) mm = "0" + mm;

  let cd = d.getFullYear() + "-" + mm + "-" + dd;

  return cd;
}

export function addDays(days, dt) {
  let d = new Date(dt);
  d.setDate(d.getDate() + days);

  let dd = d.getDate();
  if (dd <= 9) dd = "0" + dd;

  let mm = d.getMonth() + 1;
  if (mm <= 9) mm = "0" + mm;

  let cd = d.getFullYear() + "-" + mm + "-" + dd;

  return cd;
}

export const updateItemInCart = (
  cartId,
  cartItems,
  item,
  keys,
  values,
  dispatch,
  token
) => {
  keys.forEach((key, index) => {
    item[key] = values[index];
  });

  let items = [];
  for (let i = 0; i < cartItems.length; i++) {
    if (item.cart_item_id === cartItems[i].cart_item_id) items[i] = item;
    else items[i] = cartItems[i];
  }

  dispatch(updateInCart(cartId, items, token));
};

export const removeItemFromCart = (
  cartItems,
  cartId,
  cartItemId,
  token,
  dispatch
) => {
  cartItems = cartItems.filter((item) => item.cart_item_id !== cartItemId);
  dispatch(updateInCart(cartId, cartItems, token));
};
