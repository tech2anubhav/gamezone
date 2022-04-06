import React, { useEffect, useState } from "react";
import { Avatar, Button } from "../../assets/elements";
import useStyles from "../../assets/css";
import { useSelector } from "react-redux";
import Loader from "../Loader";

export default function QtySpinner({ quantity, onChange, product }) {
  const classes = useStyles();
  const [qty, setQty] = useState(quantity);
  const [loading, setLoading] = useState(false);

  const { items } = useSelector((state) => state?.cart);

  const handleIncrement = () => {
    setQty(qty + 1);
    onChange(qty + 1);
    setLoading(true);
  };

  const handleDecrement = () => {
    setQty(qty - 1);
    onChange(qty - 1);
    setLoading(true);
  };

  useEffect(() => {
    setQty(quantity);
    loading && setLoading(false);
  }, [product, items]); // eslint-disable-line

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      {loading ? (
        <Button style={{ background: "#fff" }} className={classes.submit}>
          <Loader height={25} width={7} />
        </Button>
      ) : qty === 0 ? (
        <Button
          variant="contained"
          className={classes.submit}
          onClick={handleIncrement}
        >
          ADD TO CART
        </Button>
      ) : (
        <>
          <Avatar onClick={handleDecrement} className={classes.countBtn}>
            -
          </Avatar>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: "bold",
              width: 15,
            }}
          >
            {qty}
          </div>
          <Avatar
            onClick={() => handleIncrement()}
            className={classes.countBtn}
          >
            +
          </Avatar>
        </>
      )}
    </div>
  );
}
