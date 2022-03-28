import { Box, Button, Grid, Modal, TextField } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useStyles from "../../../../assets/css";
import { addressFields } from "../../../../constant/defaultValues";
import {
  addNewAddress,
  updateAddress,
} from "../../../../redux/action/authAction";
import Loader from "../../../../component/Loader";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  bgcolor: "background.paper",
  border: "2px solid #457b9d",
  boxShadow: 24,
  borderRadius: 20,
  p: 4,
  outline: "none",
};

export default function AddEditModal(props) {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { address, setAddress, add, edit, close } = props;

  const currAddress = address;
  const { user, loading } = useSelector((state) => state?.auth);
  const [addressLookup, setAddressLookup] = useState(false);
  const [errors, setErrors] = useState(addressFields);

  const handleReset = () => {
    setErrors(addressFields);
    close();
  };

  const handleAddAddress = async () => {
    if (!handleValidations()) {
      let body = {
        ...address,
        phone: user.phone,
        default: 0,
      };

      if (add) {
        dispatch(addNewAddress(body, handleReset));
      } else {
        body["addressId"] = address.addressId;

        dispatch(updateAddress(body, handleReset));
      }
    }
  };

  const handleErrors = ({ name, msg }) => {
    if (name && msg)
      setErrors((errors) => ({
        ...errors,
        [name]: msg,
      }));
  };

  // const activateButton = () => {
  //   if (
  //     (formFields.name === `${user.firstName} ${user.lastName}` &&
  //       formFields.email === user.email &&
  //       formFields.phone === user.phone &&
  //       formFields.password === user.password) ||
  //     loading
  //   )
  //     return true;
  //   return false;
  // };

  const handleValidations = () => {
    let error = 0;
    if (!address.addressOne) {
      handleErrors({ name: "addressOne", msg: "Address is required." });
      error++;
    }

    if (!address.addressTwo) {
      handleErrors({ name: "addressTwo", msg: "Address is required." });
      error++;
    }

    if (!address.zipcode) {
      handleErrors({ name: "zipcode", msg: "Zipcode is required." });
      error++;
    }

    if (
      (address.zipcode && address.zipcode.length !== 6) ||
      isNaN(address.zipcode)
    ) {
      handleErrors({ name: "zipcode", msg: "Invalid zipcode." });
      error++;
    }

    if (!address.state) {
      handleErrors({ name: "state", msg: "State is required." });
      error++;
    }

    if (!address.city) {
      handleErrors({ name: "city", msg: "City is required." });
      error++;
    }

    return error;
  };

  const handleAddressChange = (e) => {
    if (e.target.name === "zipcode" && e.target.value.length === 6)
      lookupAddress(e.target.value);
    setAddress((address) => ({
      ...address,
      [e.target.name]: e.target.value,
    }));
    setErrors((errors) => ({ ...errors, [e.target.name]: "" }));

    console.log(address);
    console.log(currAddress);
  };

  const lookupAddress = async (zipcode) => {
    if (zipcode.length === 6) {
      setAddressLookup(true);
      const response = await fetch(
        "https://api.postalpincode.in/pincode/" + zipcode
      );
      const result = await response.json();
      setAddressLookup(false);
      console.log(result);
      if (result[0].Status === "Success") {
        handleAddressChange({
          target: { name: "state", value: result[0].PostOffice[0].State },
        });
        handleAddressChange({
          target: { name: "city", value: result[0].PostOffice[0].District },
        });
        setErrors(addressFields);
      } else {
        handleAddressChange({
          target: { name: "state", value: "" },
        });
        handleAddressChange({
          target: { name: "city", value: "" },
        });
        handleErrors({ name: "zipcode", msg: result[0].Message });
      }
    }
  };

  return (
    <Modal
      open={add || edit}
      onClose={handleReset}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "flex-start",
          }}
        >
          <div onClick={handleReset} className={classes.closeIcon}>
            <CloseIcon />
          </div>
        </div>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12}>
            <h4>
              Hi, {user.firstName} {user.lastName}{" "}
            </h4>
            <div style={{ marginBottom: 10 }}>
              {add ? "Add" : "Edit"} your address..
            </div>
          </Grid>
          <Grid item xs={12} sm={12}>
            <div className={classes.inputWithError}>
              <TextField
                value={address.addressOne}
                fullWidth
                name={"addressOne"}
                onChange={handleAddressChange}
                variant="outlined"
                label="Flat, House no."
              />
              {errors?.addressOne ? (
                <div className={classes.error}>{errors?.addressOne}</div>
              ) : null}
            </div>
          </Grid>

          <Grid item xs={12} sm={12}>
            <div className={classes.inputWithError}>
              <TextField
                value={address.addressTwo}
                fullWidth
                name={"addressTwo"}
                onChange={handleAddressChange}
                variant="outlined"
                label="Area, Street"
              />
              {errors?.addressTwo ? (
                <div className={classes.error}>{errors?.addressTwo}</div>
              ) : null}
            </div>
          </Grid>

          <Grid item xs={12} sm={12}>
            <div className={classes.inputWithError}>
              <TextField
                value={address.zipcode}
                fullWidth
                name={"zipcode"}
                onChange={handleAddressChange}
                variant="outlined"
                label="Zipcode"
              />
              {errors?.zipcode ? (
                <div className={classes.error}>{errors?.zipcode}</div>
              ) : null}
            </div>
          </Grid>

          <Grid item xs={12} sm={12}>
            <div className={classes.inputWithError}>
              <TextField
                value={addressLookup ? "loading.." : address.state}
                fullWidth
                name={"state"}
                disabled={addressLookup}
                onChange={handleAddressChange}
                variant="outlined"
                label="State"
              />
              {errors?.state ? (
                <div className={classes.error}>{errors?.state}</div>
              ) : null}
            </div>
          </Grid>

          <Grid item xs={12} sm={12}>
            <div className={classes.inputWithError}>
              <TextField
                value={addressLookup ? "loading.." : address.city}
                fullWidth
                name={"city"}
                disabled={addressLookup}
                onChange={handleAddressChange}
                variant="outlined"
                label="City"
              />
              {errors?.city ? (
                <div className={classes.error}>{errors?.city}</div>
              ) : null}
            </div>
          </Grid>

          <Grid item xs={12} sm={12}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleAddAddress}
              className={classes.addToCart}
            >
              {loading ? (
                <Loader color={"#fff"} />
              ) : add ? (
                "Add Address"
              ) : (
                "Update Address"
              )}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Modal>
  );
}
