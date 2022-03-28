import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useStyles from "../../../../assets/css";
import { CheckCircle, Delete } from "@material-ui/icons";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import AddBoxIcon from "@material-ui/icons/AddBox";
import {
  deleteAddress,
  getAllAddresses,
  makeDefault,
} from "../../../../redux/action/authAction";
import { Grid } from "@material-ui/core";
import { Button } from "@mui/material";
import AccountContainer from "../Layout";
import AddEditModal from "./Add_Edit";
import { addressFields } from "../../../../constant/defaultValues";
import { toast } from "react-toastify";
import Loader from "../../../../component/Loader";

const MyAddresses = (props) => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const { user, loading } = useSelector((state) => state?.auth);
  const { size } = props;
  const path = props?.match?.path;
  const { addresses } = user;
  const [address, setAddress] = useState(addressFields);
  const [selected, setSelected] = useState(-1);
  const [addAddress, setAddAddress] = useState(false);
  const [editAddress, setEditAddress] = useState(false);

  function handleClose() {
    setAddAddress(false);
    setEditAddress(false);
    setAddress(addressFields);
    setSelected(-1);
  }

  const FillAddresses = () =>
    addresses
      ? addresses.map((address, index) => (
          <Grid
            item
            xs={12}
            sm={size ? size : 4}
            key={index}
            style={{
              opacity: selected === address.addressId && loading && 0.5,
            }}
          >
            <div className={classes.addressCont}>
              <div>
                <div>
                  {user.firstName + " " + user.lastName}{" "}
                  <sup
                    style={{ color: "darkcyan", cursor: "pointer" }}
                    onClick={() => {
                      setEditAddress(true);
                      setAddress(address);
                    }}
                  >
                    <EditOutlinedIcon style={{ fontSize: "small" }} />
                    edit
                  </sup>
                </div>
                <div>
                  {address?.zipcode}, {address?.addressOne},{" "}
                  {address?.addressTwo}, {address?.city}, {address?.state}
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
                  style={{ fontSize: 20, color: "red", cursor: "pointer" }}
                  onClick={() => {
                    if (address.isDefault)
                      toast.warn("Default address cannot be deleted.");
                    else {
                      dispatch(deleteAddress({ addressId: address.addressId }));
                      setSelected(address.addressId);
                    }
                  }}
                />
                <Button
                  onClick={() => {
                    setSelected(address.addressId);
                    dispatch(makeDefault({ addressId: address.addressId }));
                  }}
                  disabled={address?.isDefault === 1}
                  className={
                    address?.isDefault
                      ? classes.defaultAddress
                      : classes.address
                  }
                >
                  {loading && address.addressId === selected ? (
                    <Loader />
                  ) : address.isDefault ? (
                    <>
                      <CheckCircle style={{ fontSize: 16 }} />
                      {"  "} Delivering here
                    </>
                  ) : (
                    "Deliver here"
                  )}
                </Button>
              </div>
            </div>
          </Grid>
        ))
      : null;

  const View = () => (
    <Grid container spacing={3}>
      <FillAddresses />
      <Grid item xs={12} sm={size ? size : 4}>
        <div className={classes.addressCont}>
          <Button
            style={{ padding: 10 }}
            onClick={() => {
              setAddAddress(true);
              setAddress(addressFields);
            }}
          >
            <AddBoxIcon style={{ color: "cyan" }} />
            ADD NEW
          </Button>
        </div>
      </Grid>
    </Grid>
  );

  useEffect(() => {
    !addresses && dispatch(getAllAddresses({ phone: user?.phone }));
  }, []); // eslint-disable-line

  return (
    <>
      {loading && !addresses ? (
        <div className={classes.productLoader}>
          <Loader height={100} width={20} />
        </div>
      ) : path ? (
        <AccountContainer child={View} path={path} />
      ) : (
        <View />
      )}
      <AddEditModal
        address={address}
        setAddress={setAddress}
        add={addAddress}
        edit={editAddress}
        close={handleClose}
      />
    </>
  );
};

export default MyAddresses;
