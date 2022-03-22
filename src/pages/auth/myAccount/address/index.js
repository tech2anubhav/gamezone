import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useStyles from "../../../../assets/css";
import { NavigateNext } from "@material-ui/icons";
import AddBoxIcon from "@material-ui/icons/AddBox";
import { fetchAllAddresses } from "../../../../redux/action/authAction";
import { Grid } from "@material-ui/core";

const MyAddresses = () => {
  const classes = useStyles();

  const { user } = useSelector((state) => state?.auth);
  const { addresses } = user;
  const dispatch = useDispatch();

  const [changeColor, setChangeColor] = useState(false);

  const fillAddresses = () => {
    return addresses.map((address, index) => {
      return (
        <Grid item xs={12} sm={4} key={index}>
          <div
            style={{
              padding: 10,
              height: 150,
              border: "1px solid cyan",
              borderRadius: 5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <div>
                {user.firstName + " " + user.lastName}{" "}
                <sup
                  onClick={() => handleEditAddress(item, true)}
                  style={{ color: "darkcyan", cursor: "pointer" }}
                >
                  <EditOutlinedIcon style={{ fontSize: "small" }} />
                  edit
                </sup>
              </div>
              <div>
                {address.zipcode}, {address.addressone}, {address.addresstwo},{" "}
                {address.city}, {address.state}
              </div>
            </div>
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Delete
                onClick={() => handleDeleteAddress(item)}
                style={{ fontSize: 20, color: "red" }}
              />
              <Button
                disabled={currUser.addressone === address.addressone}
                onClick={() => handleDefaultAddress(item)}
                className={
                  currUser.addressone === address.addressone
                    ? classes.defaultAddress
                    : classes.address
                }
              >
                {currUser.addressone === address.addressone ? (
                  <>
                    <CheckCircle /> Delivering Here
                  </>
                ) : (
                  "Deliver Here"
                )}
              </Button>
            </div>
          </div>
        </Grid>
      );
    });
  };

  useEffect(() => {
    dispatch(fetchAllAddresses({ mobileno: user.phone }));
  }, []);

  return (
    <div style={{ width: "100%" }} className={classes.gridContent2}>
      <div
        style={{
          width: "70%",
          display: "flex",
          alignItems: "center",
          padding: 10,
        }}
      >
        <span
          style={{ cursor: "pointer", color: changeColor ? "red" : "navy" }}
        >
          {changeColor ? (
            <u onMouseOut={() => setChangeColor(false)}>Your Account</u>
          ) : (
            <div onMouseOver={() => setChangeColor(true)}>Your Account</div>
          )}{" "}
        </span>{" "}
        <NavigateNext style={{ fontSize: 14, margin: 5 }} />{" "}
        <span style={{ color: "red" }}>Your Addresses</span>
      </div>
      <div
        style={{ width: "70%", justifyContent: "flex-start" }}
        className={classes.textStyles}
      >
        Your Addresses
      </div>
      <div style={{ width: "70%", padding: 10 }}>
        <div style={{ width: "100%" }} className={classes.gridContent2}>
          <Grid container spacing={3}>
            {fillAddresses()}
            <Grid item xs={12} sm={4}>
              <div
                style={{
                  padding: 10,
                  height: 150,
                  border: "1px solid cyan",
                  borderRadius: 5,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <Button
                  onClick={() => handleEditAddress(true, false)}
                  style={{ padding: 10 }}
                >
                  <AddBoxIcon style={{ color: "cyan" }} />
                  ADD NEW
                </Button>
              </div>
            </Grid>
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default MyAddresses;
