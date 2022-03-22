import { Box, Button, Grid, Modal, TextField } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #457b9d",
  boxShadow: 24,
  borderRadius: 20,
  p: 4,
  outline: "none",
};

export default function AddEditModal(props) {
  const { addAddress, editAddress, handleClose, user, handleAddAddress } =
    props;

  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [states, setStates] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [currUser, setCurrUser] = useState([]);
  const [addAddress, setAddAddress] = useState(false);
  const [editAddress, setEditAddress] = useState(false);
  const [addressId, setAddressId] = useState("");
  const [defaultAddress, setDefaultAddress] = useState("");

  // const handleDefaultAddress = async (address) => {
  //   let body = {
  //     address1: address.addressone,
  //     address2: address.addresstwo,
  //     state: address.state,
  //     city: address.city,
  //     zipcode: address.zipcode,
  //     mobileno: address.mobileno,
  //   };

  //   let result = await postData("userdetail/defaultAddress", body);

  //   if (result.result) {
  //     alert("Default address changed.");
  //   } else {
  //     alert("Fail to change default address.");
  //   }
  // };

  // const handleAddAddress = async () => {
  //   let body = {
  //     address1: address1,
  //     address2: address2,
  //     state: states,
  //     city: city,
  //     zipcode: zipcode,
  //     mobileno: user.phone,
  //     addressid: addressId,
  //     default: false,
  //   };

  //   if (addAddress) {
  //     let result = await postData("userAddress/addAddress", body);
  //     if (result.result === "exist") {
  //       alert("Address already exist");
  //       fetchAllAddresses().then((r) => setAddAddress(!addAddress));
  //     } else if (result.result) {
  //       alert("Address added successfully");
  //       await fetchAllAddresses();
  //       setAddAddress(false);
  //     }
  //   } else {
  //     if (currUser.addressone === defaultAddress) body.default = true;

  //     let result = await postData("userdetail/editAddress", body);

  //     if (result.result) {
  //       alert("Address updated successfully.");
  //       await fetchAllAddresses();
  //       setEditAddress(false);
  //     } else {
  //       alert("Fail to update address.");
  //     }
  //   }
  // };

  // const handleDeleteAddress = async (address) => {
  //   if (currUser.addressone === address.addressone)
  //     alert("Default address cannot be deleted");
  //   else {
  //     let result = await postData("userAddress/deleteAddress", {
  //       addressid: address.addressid,
  //     });

  //     if (result.result) {
  //       alert("Address deleted successfully.");
  //       fetchAllAddresses().then((r) => 0);
  //     } else alert("Failed to delete address");
  //   }
  // };

  // const fetchStateCity = async (value) => {
  //   setZipcode(value);
  //   if (value.length === 6) {
  //     const response = await fetch(
  //       "https://api.postalpincode.in/pincode/" + value
  //     );
  //     const result = await response.json();
  //     if (result[0].PostOffice) {
  //       setStates(result[0].PostOffice[0].State);
  //       setCity(result[0].PostOffice[0].District);
  //     }
  //   }
  // };

  // const handleEditAddress = (address, current) => {
  //   if (current) {
  //     setEditAddress(current);
  //     setAddAddress(!current);
  //     setAddress1(address.addressone);
  //     setAddress2(address.addresstwo);
  //     setCity(address.city);
  //     setDefaultAddress(address.addressone);
  //     setStates(address.state);
  //     setZipcode(address.zipcode);
  //     setAddressId(address.addressid);
  //   } else if (!address && !current) {
  //     setAddAddress(current);
  //     setEditAddress(current);
  //   } else {
  //     setAddAddress(!current);
  //     setEditAddress(current);
  //     setAddress1("");
  //     setAddress2("");
  //     setCity("");
  //     setStates("");
  //     setZipcode("");
  //   }
  // };

  return (
    <Modal
      open={addAddress || editAddress}
      onClose={handleClose}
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
          <div
            onClick={handleClose}
            style={{
              border: "outset",
              background: "blue",
              color: "primary",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <CloseIcon style={{ color: "#FFF" }} />
          </div>
        </div>
        <Grid container spacing={1} style={{ padding: 10 }}>
          <Grid item xs={12}>
            <h4>
              Hi {user.firstname} {user.lastname}{" "}
            </h4>
            <h5>{addAddress ? "Add" : "Edit"} your address..</h5>
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth variant="outlined" label="Flat, House no." />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth variant="outlined" label="Area, Street" />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth variant="outlined" label="Zipcode" />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth variant="outlined" label="State" />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth variant="outlined" label="City" />
          </Grid>

          <Grid item xs={12}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleAddAddress}
              color="primary"
            >
              {addAddress ? "Add Address" : "Update Address"}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Modal>
  );
}
