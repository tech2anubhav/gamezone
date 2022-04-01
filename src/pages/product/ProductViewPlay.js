import { useState } from "react";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import { useDispatch, useSelector } from "react-redux";
import {
  PeopleOutline,
  PersonOutline,
  SportsEsports,
} from "../../assets/icons";
import SlotSelector from "../../component/basket/SlotSelector";
import useStyles from "../../assets/css";
import { getCurrentDate, removeItemFromCart, updateItemInCart } from "./Common";
import { updateInCart } from "../../redux/action/cartAction";

const ProductViewPlay = ({
  productName,
  product,
  startDate,
  setStartDate,
  setRefresh,
}) => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const cartItems = useSelector((state) => state?.cart?.items);
  const { cartId } = useSelector((state) => state?.cart);
  const { token } = useSelector((state) => state?.auth?.user);

  const findProductInCart = () => {
    for (let i = 0; i < cartItems?.length; i++) {
      if (productName + " - to play" === cartItems[i].cart_item_id)
        return cartItems[i];
    }
    return [];
  };
  const [player, setPlayer] = useState(findProductInCart().player || 1);

  const handleQtyChange = (slots) => {
    setRefresh((r) => !r);
    if (!slots.length) {
      removeItemFromCart(
        cartItems,
        cartId,
        `${productName} - to play`,
        token,
        dispatch
      );
    } else {
      let itemInCart = findProductInCart();
      if (itemInCart.slotsSelected) {
        updateItemInCart(
          cartId,
          cartItems,
          itemInCart,
          ["slotsSelected", "duration"],
          [slots, slots.length],
          dispatch,
          token
        );
        return;
      }
      let item = {};
      item.cart_item_id = productName + " - to play";
      item.slotsSelected = slots;
      item.duration = slots.length;
      item.player = player;
      item.time = "hour";
      item.play_date = startDate;
      item.product = product;

      let items = [...cartItems, item];

      dispatch(updateInCart(cartId, items, token));
    }
  };

  const handlePlayerChange = (value) => {
    setPlayer(value);
    let itemInCart = findProductInCart();
    if (itemInCart.player) {
      updateItemInCart(
        cartId,
        cartItems,
        itemInCart,
        ["player"],
        [value],
        dispatch,
        token
      );
    }
  };

  const handleDateChange = (e) => {
    setStartDate(e.target.value);
    let itemInCart = findProductInCart();
    if (itemInCart.play_date) {
      updateItemInCart(
        cartId,
        cartItems,
        itemInCart,
        ["play_date"],
        [e.target.value],
        dispatch,
        token
      );
    }
  };

  return (
    <div>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={6}>
          <div style={{ padding: 10 }}>
            <div style={{ marginBottom: 10 }}>Select Play Date</div>
            <TextField
              fullWidth
              id="date"
              label="Start Date"
              variant="outlined"
              onChange={handleDateChange}
              type="date"
              value={startDate}
              className={classes.textField}
              InputLabelProps={{
                shrink: true,
              }}
              inputProps={{ min: getCurrentDate() }}
            />
          </div>
        </Grid>

        <Grid item xs={12} sm={6}>
          <div style={{ padding: 10 }}>
            <div>
              <div>Select Players</div>
              <div style={{ display: "flex" }}>
                <button
                  // disabled={!slotsSelected?.length}
                  onClick={() => handlePlayerChange(1)}
                  className={player === 1 ? classes.tsBtnActive : classes.tsBtn}
                >
                  <PersonOutline />
                  <SportsEsports />
                </button>

                <button
                  // disabled={!slotsSelected?.length}
                  onClick={() => handlePlayerChange(2)}
                  className={player === 2 ? classes.tsBtnActive : classes.tsBtn}
                >
                  <SportsEsports /> <PeopleOutline /> <SportsEsports />
                </button>
              </div>
            </div>
          </div>
        </Grid>
      </Grid>
      <div style={{ marginLeft: 10 }}>Select Your Play Time</div>
      <div style={{ marginLeft: 10 }}>
        <SlotSelector
          slots={findProductInCart().slotsSelected || []}
          onChange={handleQtyChange}
          product={product}
          productName={productName}
        />
      </div>
    </div>
  );
};

export default ProductViewPlay;
