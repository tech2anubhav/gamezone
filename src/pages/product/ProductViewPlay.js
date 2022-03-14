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
import useStyles from "../../assets/css";

const ProductViewPlay = ({ product, startDate, setStartDate }) => {
  const dispatch = useDispatch();
  const classes = useStyles();

  const cartItems = useSelector((state) => state?.cart?.items);

  const [slotSelected, setSlotSelected] = useState([]);
  const [player, setPlayer] = useState(1);

  const selectSlot = (value, action) => {
    let slots = slotSelected;
    if (action === "push") {
      slots.push(value);
    } else {
      let index = slots.indexOf(value);
      if (index !== -1) {
        slots.splice(index, 1);
      }
    }
    setSlotSelected(slots);
  };

  const findSlotInCart = (product) => {
    if (product === 0) {
      return 0;
    }
    for (let i = 0; i < cartItems?.length; i++) {
      if (product?.gamename.concat(" - to play") === cartItems[i]) {
        return JSON.parse(
          cartItems[product?.gamename.concat(" - to play")].slotsSelected
        )?.length;
      }
    }
    return 0;
  };

  const handlePlayerChange = (value) => {
    if (slotSelected?.length) {
      setPlayer(value);
      product["qtydemandPlay"] = value;

      dispatch({
        type: "ADD_CART",
        payload: [
          product?.gameid
            ? product?.gamename + " - to play"
            : product?.accessoryid
            ? product?.accessoryname
            : product?.subcategoryname,
          product,
        ],
      });
    }
  };

  return (
    <div>
      <Grid container spacing={1}>
        <Grid product xs={12} sm={6}>
          <div style={{ padding: 10 }}>
            <div>
              <div style={{ marginBottom: 10 }}>Select Play Date</div>
              <TextField
                id="date"
                label="Booking Date"
                variant="outlined"
                onChange={(event) => setStartDate(event.target.value)}
                type="date"
                value={startDate}
                className={classes.textField}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </div>
          </div>
        </Grid>

        <Grid product xs={12} sm={6}>
          <div style={{ padding: 10 }}>
            <div>
              <div style={{ marginBottom: 10 }}>Select Players</div>
              <div style={{ display: "flex" }}>
                <button
                  disabled={!slotSelected?.length}
                  onClick={() => handlePlayerChange(1)}
                  className={
                    player === 2 || !slotSelected?.length
                      ? classes.tsBtn
                      : classes.tsBtnActive
                  }
                >
                  <PersonOutline />
                  <SportsEsports />
                </button>

                <button
                  disabled={!slotSelected?.length}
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
      <div style={{ marginLeft: 10, marginTop: 20, fontSize: 16 }}>
        Select Your Play Time
      </div>
      <div>
        <SlotSelector
          value={findSlotInCart(product)}
          onChange={() => false}
          product={product}
          slotSelected={slotSelected}
          selectSlot={selectSlot}
          keys={cartItems.length}
          cart={cartItems}
          rent={false}
        />
      </div>
    </div>
  );
};

export default ProductViewPlay;
