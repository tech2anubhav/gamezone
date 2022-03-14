import React, { useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Avatar from "@material-ui/core/Avatar";
import Button from "@material-ui/core/Button";

const useStyles = makeStyles((theme) => ({
  orange: {
    color: "#FFF",
    background: "#1e6b7b",
    width: theme.spacing(4),
    height: theme.spacing(4),
    cursor: "pointer",
  },
}));

export default function QtySpinner({ quantity, onChange, productName }) {
  const classes = useStyles();
  const [qty, setQty] = useState(quantity);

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
  }, [productName]);

  return (
    <div>
      {qty === 0 ? (
        <div
          style={{
            alignItems: "center",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Button
            variant="contained"
            style={{
              background: "#1e6b7b",
              color: "#FFF",
              fontSize: 14,
              fontWeight: 600,
              width: 180,
            }}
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
            flexDirection: "row",
          }}
        >
          <Avatar
            onClick={handleDecrement}
            style={{ marginRight: 15, fontWeight: 900 }}
            className={classes.orange}
          >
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
            style={{ marginLeft: 15, fontWeight: 900 }}
            className={classes.orange}
          >
            +
          </Avatar>
        </div>
      )}
    </div>
  );
}
