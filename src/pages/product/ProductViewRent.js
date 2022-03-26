import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import { useEffect, useState } from "react";
import TodayIcon from "@material-ui/icons/Today";
import useStyles from "../../assets/css";
import { useDispatch, useSelector } from "react-redux";
import QtySpinner from "../../component/basket/QtySpinner";
import {
  addDays,
  getCurrentDate,
  removeItemFromCart,
  updateItemInCart,
} from "./Common";
import { updateInCart } from "../../redux/action/cartAction";

const ProductViewRent = ({
  product,
  productName,
  startDate,
  setStartDate,
  setRefresh,
}) => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state?.cart?.items);
  const { cartId } = useSelector((state) => state?.cart);
  const { token } = useSelector((state) => state?.auth?.user);
  const rentamt = product?.offer > 0 ? product?.offer : product?.rentamt;

  const [endDate, setEndDate] = useState(addDays(1, getCurrentDate()));
  const [msg, setMsg] = useState("");

  const handleSelectDate = (e) => {
    const sd = e.target.value;
    setStartDate(sd);
    let duration = handleDateDifference(endDate, false);
    let ed = addDays(duration, sd);
    setEndDate(ed);
    let itemInCart = findProductInCart();
    if (itemInCart) {
      updateItemInCart(
        cartId,
        cartItems,
        itemInCart,
        ["start_date", "end_date", "duration"],
        [sd, ed, duration],
        dispatch,
        token
      );
      return;
    }
  };

  const handleDateDifference = (endDate, updateItem = true) => {
    setEndDate(endDate);
    let sd = new Date(startDate);
    let ed = new Date(endDate);
    const diffTime = Math.abs(ed - sd);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let itemInCart = findProductInCart();
    if (itemInCart && updateItem) {
      updateItemInCart(
        cartId,
        cartItems,
        itemInCart,
        ["start_date", "end_date", "duration"],
        [startDate, endDate, diffDays],
        dispatch,
        token
      );
    }

    return diffDays;
  };

  const getPrice = (state, price) => {
    let days = 0;
    let sd = startDate;
    let ed = endDate;
    if (state === "Day") {
      days = 1;
      ed = addDays(days, sd);
    } else if (state === "Week") {
      days = 7;
      ed = addDays(days, sd);
    } else if (state === "Month") {
      days = 30;
      ed = addDays(days, sd);
    }
    setEndDate(ed);
    setMsg(`Rent for ${state} is Rs. ${price}`);

    let itemInCart = findProductInCart();
    if (itemInCart) {
      updateItemInCart(
        cartId,
        cartItems,
        itemInCart,
        ["start_date", "end_date", "duration"],
        [sd, ed, days],
        dispatch,
        token
      );
    }
  };

  const findProductInCart = () => {
    for (let i = 0; i < cartItems?.length; i++) {
      if (productName + " - on rent" === cartItems[i].cart_item_id)
        return cartItems[i];
    }
    return 0;
  };

  const handleQtyChange = (quantity) => {
    let itemInCart = findProductInCart();
    setRefresh((r) => !r);
    if (quantity === 0) {
      removeItemFromCart(
        cartItems,
        cartId,
        itemInCart.cart_item_id,
        token,
        dispatch
      );
    } else {
      if (itemInCart) {
        updateItemInCart(
          cartId,
          cartItems,
          itemInCart,
          ["cart_quantity"],
          [quantity],
          dispatch,
          token
        );
        return;
      }
      let item = {};
      item.cart_item_id = productName + " - on rent";
      item.cart_quantity = quantity;
      item.duration = handleDateDifference(endDate);
      item.time = "day";
      item.start_date = startDate;
      item.end_date = endDate;
      item.product = product;

      let items = [...cartItems, item];
      dispatch(updateInCart(cartId, items, token));
    }
  };

  useEffect(() => {
    let itemInCart = findProductInCart();
    if (itemInCart) {
      setStartDate(itemInCart.start_date);
      setEndDate(itemInCart.end_date);
    } else setStartDate(getCurrentDate());
  }, [product]); // eslint-disable-line

  const DurationTile = ({ type, rentamt }) => (
    <div
      onClick={() => getPrice(type, rentamt)}
      style={{
        background:
          type === "Day" ? "#12CBC4" : type === "Week" ? "#60a3bc" : "#1289A7",
      }}
      className={classes.durationSelect}
    >
      <div>{type} Price </div>
      <div>&#8377; {rentamt} </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex" }}>
        <DurationTile type="Day" rentamt={rentamt} />
        <DurationTile type="Week" rentamt={rentamt * 7} />
        <DurationTile type="Month" rentamt={rentamt * 30} />
      </div>
      <div
        style={{
          display: "flex",
          padding: 10,
          width: 400,
        }}
      >
        <span>
          <TodayIcon />{" "}
        </span>
        <span>Select Rent Duration</span>
      </div>
      <Grid container spacing={1}>
        <Grid item xs>
          <TextField
            fullWidth
            id="date"
            label="Start Date"
            variant="outlined"
            onChange={handleSelectDate}
            type="date"
            value={startDate}
            className={classes.textField}
            InputLabelProps={{
              shrink: true,
            }}
            inputProps={{ min: getCurrentDate() }}
          />
        </Grid>
        <Grid item xs>
          <TextField
            fullWidth={true}
            id="date"
            label="End Date"
            variant="outlined"
            type="date"
            onChange={(e) => handleDateDifference(e.target.value)}
            value={endDate}
            className={classes.textField}
            InputLabelProps={{
              shrink: true,
            }}
            inputProps={{
              min: (1, startDate),
            }}
          />
        </Grid>
      </Grid>
      <div style={{ padding: 10 }}>{msg}</div>

      <div style={{ padding: 10, marginBottom: 20 }}>
        <QtySpinner
          quantity={findProductInCart().cart_quantity || 0}
          onChange={handleQtyChange}
          product={product}
        />
      </div>
    </div>
  );
};

export default ProductViewRent;
