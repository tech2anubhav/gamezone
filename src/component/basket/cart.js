import { useDispatch, useSelector } from "react-redux";
import Delete from "@material-ui/icons/Delete";
import { serverURL } from "../../config";
import { Button } from "@material-ui/core";
import useStyles from "../../assets/css";
import { ShoppingCartOutlined } from "@material-ui/icons";
import { changeItem } from "../Common";
import { useHistory } from "react-router-dom";
import { removeItemFromCart } from "../../pages/product/Common";

const Cart = (props) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
<<<<<<< HEAD
  const { items, cartId, totalAmount, actualAmount, discount } = useSelector(
    (state) => state?.cart
  );
  const { token } = useSelector((state) => state?.auth?.user);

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
=======
  const { items, cartId, price, discount, totalAmount } = useSelector(
    (state) => state?.cart
  );
  const { token, firstName, lastName, phone, email } = useSelector(
    (state) => state?.auth?.user
  );
>>>>>>> 9b27b913ea3f5bca25a52ae719f8027fd1495754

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
            <div style={{ width: 40, textAlign: "right" }}>{price}</div>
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
              {discount}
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
              {totalAmount}
            </div>
          </div>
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
        <div
          key={index}
          className={classes.cartItems}
          style={{ minHeight: 100 }}
        >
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
                  color: "#457b9d",
                }}
              >
                {props.page
                  ? itemName
                  : itemName.length > 15
                  ? itemName.toUpperCase().substring(0, 13) + ".."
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
              onClick={() =>
                removeItemFromCart(
                  items,
                  cartId,
                  item.cart_item_id,
                  token,
                  dispatch
                )
              }
            />
          </div>
        </div>
      );
    });
  };

  return (
    <div style={{ height: !props.page ? "100vh" : "" }}>
      <div
        style={{
          display: "flex",
          minWidth: 300,
          height: !props.page ? "7%" : "",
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
              justifyContent: "space-between",
              width: "100%",
              alignItems: "center",
              color: "#457b9d",
              margin: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <ShoppingCartOutlined />{" "}
              {items?.length ? "My Cart" : "Cart is empty"}
            </div>
            <div>
              {items?.length
                ? items?.length + (items?.length > 1 ? " items" : " item")
                : null}
            </div>
          </div>
        </div>
      </div>

      <div className={props.page ? classes.cartPage : classes.cartDrawer}>
        <div>{listCartItems()}</div>
        <div>{items?.length ? paymentDetails() : null}</div>
      </div>
      {items.length ? (
        <div style={{ margin: 10 }}>
          <Button
            variant="contained"
            fullWidth
            style={{
              background: "#457b9d",
              color: "#fff",
              fontWeight: 600,
              height: !props.page ? "9%" : "",
            }}
            onClick={() =>
              props.page
                ? history.push(
                    `/payment/${firstName}/${lastName}/${totalAmount}/${phone}/${email}`
                  )
                : history.push("/checkout")
            }
          >
            {props.page ? "Proceed to Pay" : "Proceed to checkout"}
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default Cart;
