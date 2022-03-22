import { useState } from "react";
import { Divider, TextField } from "@material-ui/core";
import useStyles from "../../../../assets/css";
import { NavigateNext } from "@material-ui/icons";
import Header from "../../../../component/Header";

const MyProfile = () => {
  const classes = useStyles();

  const [changeColor, setChangeColor] = useState(false);

  //   const handleUserUpdate = async () => {
  //     let body = {
  //       firstname: name.split(" ")[0],
  //       lastname: name.slice(name.indexOf(" ") + 1),
  //       email: email,
  //       mobileno: mobile,
  //       password: password,
  //       oldmobileno: oldMobile,
  //     };

  //     let result = await postData("userdetail/updateUserData", body);
  //   };

  return (
    <div style={{ overflow: "hidden" }}>
      <Header mode={localStorage.getItem("mode")} />
      <div className={classes.gridContent2}>
        <div style={{ display: "flex", alignItems: "center", padding: 10 }}>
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
          <span style={{ color: "red" }}>Login & Security</span>
        </div>
        <div
          style={{ justifyContent: "flex-start" }}
          className={classes.textStyles}
        >
          Login & Security
        </div>
        <div style={{ width: 350, border: "1px solid cyan", padding: 10 }}>
          <div className={classes.userData}>
            <TextField label="Name" variant="outlined" fullWidth />

            <div style={{ marginTop: 10, marginBottom: 10 }}>
              <Divider />
            </div>

            <TextField label="Email ID" variant="outlined" fullWidth />

            <div style={{ marginTop: 10, marginBottom: 10 }}>
              <Divider />
            </div>

            <TextField label="Mobile No" variant="outlined" fullWidth />

            <div style={{ marginTop: 10, marginBottom: 10 }}>
              <Divider />
            </div>

            <TextField label="Password" variant="outlined" fullWidth />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
