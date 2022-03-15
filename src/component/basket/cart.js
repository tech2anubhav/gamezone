import { useDispatch, useSelector } from "react-redux";
import Delete from "@material-ui/icons/Delete";
import { serverURL } from "../../config";
import { Button } from "@material-ui/core";
import useStyles from "../../assets/css";
import { ShoppingCartOutlined } from "@material-ui/icons";
import { removeFromCart } from "../../redux/action/cartAction";
import { changeItem } from "../Common";
import { useHistory } from "react-router-dom";

const Cart = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const { items } = useSelector((state) => state?.cart);

  const totalAmt = () => {
    let amt = 0;
    for (let i = 0; i < items?.length; i++) {
      amt +=
        (items[i].product.offer > 0
          ? items[i].product.offer
          : items[i].product.rentamt) *
        items[i].duration *
        (items[i].player ? items[i].player : items[i].cart_quantity);
    }
    return amt;
  };

  const totalSaving = () => {
    let saving = 0;
    for (let i = 0; i < items?.length; i++) {
      saving +=
        (items[i].product.rentamt - items[i].product.offer) *
        items[i].duration *
        (items[i].player ? items[i].player : items[i].cart_quantity);
    }
    return saving;
  };

  const actualAmt = () => {
    let price = 0;
    for (let i = 0; i < items?.length; i++) {
      price +=
        items[i].product.rentamt *
        items[i].duration *
        (items[i].player ? items[i].player : items[i].cart_quantity);
    }
    return price;
  };

  const handleBuy = () => {
    return 0;
  };

  const paymentDetails = () => {
    return (
      <div>
        <div className={classes.payment_det}>
          <div style={{ borderBottom: "1px solid rgb(96, 163, 188)" }}>
            Payment Details
          </div>
        </div>

        <div className={classes.payment_det_divider}>
          <div className={classes.payment_det_heading}>M.R.P</div>
          <div className={classes.cartAmount}>
            <div style={{ width: 15 }}>&#8377;</div>{" "}
            <div style={{ width: 40, textAlign: "right" }}>{actualAmt()}</div>
          </div>
        </div>

        <div className={classes.payment_det_divider}>
          <div className={classes.payment_det_disc_heading}>
            Product Discount
          </div>
          <div className={classes.cartAmount}>
            <div style={{ width: 15 }}>&#8377;</div>{" "}
            <div
              className={classes.payment_det_disc_heading}
              style={{ width: 40, textAlign: "right" }}
            >
              {totalSaving()}
            </div>
          </div>
        </div>

        <div className={classes.payment_det_divider}>
          <div className={classes.payment_det_heading}>Delivery Charges</div>
          <div className={classes.cartAmount}>
            <div style={{ width: 15 }}>&#8377;</div>{" "}
            <div style={{ width: 40, textAlign: "right" }}>{0}</div>
          </div>
        </div>

        <div className={classes.payment_det_divider}>
          <div
            className={classes.payment_det_total_heading}
            style={{ fontWeight: 700 }}
          >
            Total Amount
          </div>
          <div className={classes.cartAmount}>
            <div style={{ width: 15 }}>&#8377;</div>{" "}
            <div
              className={classes.payment_det_total_heading}
              style={{ width: 40, textAlign: "right" }}
            >
              {totalAmt()}
            </div>
          </div>
        </div>

        <div style={{ margin: 10 }}>
          <Button
            variant="contained"
            onClick={handleBuy}
            olor="primary"
            fullWidth
            style={{
              background: "rgb(69, 123, 157)",
              color: "#FFF",
              fontWeight: 600,
            }}
          >
            Proceed
          </Button>
        </div>
      </div>
    );
  };

  const listCartItems = () => {
    return items?.map((item, index) => {
      const itemName = item.cart_item_id.substring(
        0,
        item.cart_item_id.indexOf(" - ")
      );
      return (
        <div key={index} className={classes.cartItems}>
          <div style={{ display: "flex", width: "100%" }}>
            <div
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                alt={itemName}
                src={`${serverURL}/images/${item.product.picture}`}
                width={120}
                onClick={() => changeItem(item, history)}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
              }}
            >
              <div
                style={{
                  fontWeight: 500,
                  color: "rgb(69, 123, 157)",
                }}
              >
                {itemName.length > 17
                  ? itemName.toUpperCase().substring(0, 15) + ".."
                  : itemName}
              </div>
              <div style={{ fontSize: 13, padding: "0px 2px" }}>
                Day Price: <s> &#8377;{item.product.rentamt}</s>
              </div>
              <div style={{ fontSize: 13, padding: "0px 2px" }}>
                <b style={{ color: "green" }}>You save </b>

                <b>&#8377; {item.product.rentamt - item.product.offer}</b>
              </div>
              <div style={{ fontSize: 12 }}>
                {(item.player ? item.player : item.cart_quantity) +
                  (item.cart_item_id.includes(" - to play") ? "p " : "u ")}
                <b>x</b>{" "}
                {item.duration +
                  "-" +
                  item.time +
                  (item.duration > 1 ? "s" : "")}{" "}
                <b>x</b> &#8377;
                {item.product.offer > 0
                  ? item.product.offer
                  : item.product.rate
                  ? item.product.rate
                  : item.product.rentamt}
              </div>
            </div>
          </div>
          <div
            style={{
              marginRight: 10,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
              alignItems: "flex-end",
            }}
          >
            <div className={classes.cartAmount}>
              <div style={{ width: 15 }}>&#8377;</div>{" "}
              <div style={{ width: 40, textAlign: "right" }}>
                {(item.product.offer
                  ? item.product.offer
                  : item.product.rentamt) *
                  (item.player ? item.player : item.cart_quantity) *
                  item.duration}
              </div>
            </div>

            <Delete
              style={{ fontSize: 20, color: "red", cursor: "pointer" }}
              onClick={() => dispatch(removeFromCart(item.cart_item_id))}
            />
          </div>
        </div>
      );
    });
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          minWidth: 300,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              fontWeight: 400,
              display: "flex",
              alignItems: "center",
              color: "rgb(69, 123, 157)",
              margin: 10,
            }}
          >
            <ShoppingCartOutlined style={{ color: "rgb(69, 123, 157)" }} /> Cart
          </div>
          <div
            style={{
              fontWeight: 400,
              display: "flex",
              alignItems: "center",
              color: "rgb(69, 123, 157)",
              margin: 10,
            }}
          >
            {items?.length ? `${items?.length} Items` : "Cart is empty"}
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgb(96, 163, 188)" }}>
        {listCartItems()}
        {paymentDetails()}
      </div>
    </div>
  );
};

export default Cart;
