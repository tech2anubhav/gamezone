import { useState } from "react";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import { useDispatch, useSelector } from "react-redux";
import {
  PeopleOutline,
  PersonOutline,
  SportsEsports,
} from "@material-ui/icons";
import SlotSelector from "../../component/basket/SlotSelector";
import { addToCart, removeFromCart } from "../../redux/action/cartAction";
import useStyles from "../../assets/css";
import { getCurrentDate } from "./Common";

const ProductViewPlay = ({ productName, product, startDate, setStartDate }) => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const cartItems = useSelector((state) => state?.cart?.items);

  const [player, setPlayer] = useState(1);

  const findProductInCart = () => {
    for (let i = 0; i < cartItems?.length; i++) {
      if (productName + " - to play" === cartItems[i].cart_item_id)
        return cartItems[i].slotsSelected;
    }
    return [];
  };

  const handleQtyChange = (slots) => {
    if (!slots.length) {
      dispatch(removeFromCart(productName + " - to play"));
    } else {
      let item = {};
      item.cart_item_id = productName + " - to play";
      item.slotsSelected = slots;
      item.duration = slots.length;
      item.player = 1;
      item.time = "hour";
      item.play_date = startDate;
      item.product = product;

      dispatch(addToCart(item));
    }
  };

  const handlePlayerChange = (value) => {
    // if (slotsSelected?.length) {
    //   setPlayer(value);
    //   product["qtydemandPlay"] = value;

    //   dispatch({
    //     type: "ADD_CART",
    //     payload: [
    //       product?.gameid
    //         ? product?.gamename + " - to play"
    //         : product?.accessoryid
    //         ? product?.accessoryname
    //         : product?.subcategoryname,
    //       product,
    //     ],
    //   });
    // }
    return 0;
  };

  return (
    <div>
      <Grid container spacing={1}>
        <Grid product item xs={12} sm={6}>
          <div style={{ padding: 10 }}>
            <div style={{ marginBottom: 10 }}>Select Play Date</div>
            <TextField
              fullWidth
              id="date"
              label="Start Date"
              variant="outlined"
              onChange={(e) => setStartDate(e.target.value)}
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

        <Grid product item xs={12} sm={6}>
          <div style={{ padding: 10 }}>
            <div>
              <div>Select Players</div>
              <div style={{ display: "flex" }}>
                <button
                  // disabled={!slotsSelected?.length}
                  onClick={() => handlePlayerChange(1)}
                  className={classes.tsBtn}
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
          slots={findProductInCart()}
          onChange={handleQtyChange}
          product={product}
          productName={productName}
        />
      </div>
    </div>
  );
};

export default ProductViewPlay;
