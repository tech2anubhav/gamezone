import React, { useEffect, useState } from "react";
import Avatar from "@material-ui/core/Avatar";
import Button from "@material-ui/core/Button";
import useStyles from "../../assets/css";
import { useSelector } from "react-redux";
import Loader from "../Loader";

export default function QtySpinner({ quantity, onChange, product }) {
  const classes = useStyles();
  const [qty, setQty] = useState(quantity);

  const { items, loading } = useSelector((state) => state?.cart);

  const handleIncrement = () => {
    setQty(qty + 1);
    onChange(qty + 1);
  };

  const handleDecrement = () => {
    setQty(qty - 1);
    onChange(qty - 1);
  };

  useEffect(() => {
    setQty(quantity);
    // eslint-disable-next-line
  }, [product, items]);

  return loading ? (
    <Loader height={25} width={7} />
  ) : (
    <div>
      {qty === 0 ? (
        <div
          style={{
            alignItems: "center",
            display: "flex",
          }}
        >
          <Button
            variant="contained"
            className={classes.submit}
            onClick={handleIncrement}
          >
            ADD TO CART
          </Button>
        </div>
      ) : (
        <div
          style={{
            alignItems: "center",
            display: "flex",
          }}
        >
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
        </div>
      )}
    </div>
  );
}
