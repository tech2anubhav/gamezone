import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import { useState } from "react";
import TodayIcon from "@material-ui/icons/Today";
import useStyles from "../../assets/css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../redux/action/cartAction";
import QtySpinner from "../../component/basket/QtySpinner";

const ProductViewRent = ({ product, productName, startDate, setStartDate }) => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state?.cart?.items);
  const rentamt = product?.offer > 0 ? product?.offer : product?.rentamt;

  const [endDate, setEndDate] = useState(addDays(1, getCurrentDate()));
  const [msg, setMsg] = useState("");

  const handleSelectDate = (e) => {
    const value = e.target.value;
    setStartDate(value);
    setEndDate(addDays(1, value));
  };

  const handleDateDifference = (endDate) => {
    setEndDate(endDate);
    let sd = new Date(startDate);
    let ed = new Date(endDate);
    const diffTime = Math.abs(ed - sd);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
  };

  function getCurrentDate() {
    let d = new Date();
    let dd = d.getDate();
    if (dd <= 9) dd = "0" + dd;

    let mm = d.getMonth() + 1;
    if (mm <= 9) mm = "0" + mm;

    let cd = d.getFullYear() + "-" + mm + "-" + dd;

    return cd;
  }

  function addDays(days, dt) {
    let d = new Date(dt);
    d.setDate(d.getDate() + days);

    let dd = d.getDate();
    if (dd <= 9) dd = "0" + dd;

    let mm = d.getMonth() + 1;
    if (mm <= 9) mm = "0" + mm;

    let cd = d.getFullYear() + "-" + mm + "-" + dd;

    return cd;
  }

  const getPrice = (state, price) => {
    let days = 0;
    let cd = startDate;
    let ed = endDate;
    if (state === "Day") {
      days = 1;
      ed = addDays(days, cd);
    } else if (state === "Week") {
      days = 7;
      ed = addDays(days, cd);
    } else if (state === "Month") {
      days = 30;
      ed = addDays(days, cd);
    }
    setEndDate(ed);
    setMsg(`Rent for ${state} is Rs. ${price}`);
  };

  const findProductInCart = () => {
    for (let i = 0; i < cartItems?.length; i++) {
      if (productName + " - on rent" === cartItems[i].cart_item_id)
        return cartItems[i].cart_quantity;
    }
    return 0;
  };

  const handleQtyChange = (quantity) => {
    if (quantity === 0) {
      dispatch(removeFromCart(productName + " - on rent"));
    } else {
      let item = {};
      item.cart_item_id = productName + " - on rent";
      item.cart_quantity = quantity;
      item.duration = handleDateDifference(endDate, product.rentamt);
      item.time = "day";
      item.start_date = startDate;
      item.end_date = endDate;
      item.product = product;

      dispatch(addToCart(item));
    }
  };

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
            onChange={(event) => handleDateDifference(event, rentamt)}
            value={endDate}
            className={classes.textField}
            InputLabelProps={{
              shrink: true,
            }}
            inputProps={{
              min: addDays(1, startDate),
            }}
          />
        </Grid>
      </Grid>
      <div style={{ padding: 10 }}>{msg}</div>

      <div style={{ padding: 10, marginBottom: 20 }}>
        <QtySpinner
          quantity={findProductInCart(product)}
          onChange={handleQtyChange}
          ProductName={productName}
        />
      </div>
    </div>
  );
};

export default ProductViewRent;
