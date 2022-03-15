import React, { useState, useEffect } from "react";
import Grid from "@material-ui/core/Grid";
import useStyles from "../../assets/css";
import Button from "@material-ui/core/Button";
import { totalSlots } from "../../constant/defaultValues";
import { removeFromCart } from "../../redux/action/cartAction";
import { useDispatch, useSelector } from "react-redux";

export default function SlotSelector(props) {
  const { onChange, product, productName, slots } = props;
  const cartItems = useSelector((state) => state?.cart?.items);

  const classes = useStyles();
  const dispatch = useDispatch();

  const [selectedSlots, setSelectedSlots] = useState(slots);

  useEffect(() => {
    setSelectedSlots(slots);
    // eslint-disable-next-line
  }, [product, cartItems.length]);

  const selectSlot = (e) => {
    let newSlots = slots;
    if (newSlots.includes(e.target.name)) {
      newSlots = newSlots.filter((slot) => slot !== e.target.name);
    } else newSlots.push(e.target.name);
    setSelectedSlots(newSlots);
    onChange(newSlots);
  };

  const setSlots = () =>
    totalSlots.map((slot, index) => (
      <Grid item xs key={index}>
        <button
          disabled={!product?.slotsavailable?.includes(slot)}
          id={index}
          onClick={selectSlot}
          className={
            !product?.slotsavailable?.includes(slot)
              ? classes.tsBtnDisabled
              : selectedSlots?.includes(slot)
              ? classes.tsBtnActive
              : classes.tsBtn
          }
          name={slot}
        >
          {slot}
        </button>
      </Grid>
    ));

  return (
    <>
      <Grid container spacing={0}>
        {setSlots()}
      </Grid>

      <div
        style={{
          alignItems: "center",
          display: "flex",
          marginTop: 20,
        }}
      >
        {slots?.length ? (
          <Button
            variant="contained"
            className={classes.addToCart}
            onClick={() => {
              setSelectedSlots([]);
              dispatch(removeFromCart(productName + " - to play"));
            }}
          >
            Clear Selection
          </Button>
        ) : (
          <p style={{ color: "darkcyan" }}>
            "Select from available slots to reserve your seat."
          </p>
        )}
      </div>
    </>
  );
}
