import { Box, Button, Modal } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, resetOtp } from "../redux/action/authAction";
import { InputAdornment, TextField } from "@mui/material";
import { Email } from "@material-ui/icons";
import { checkUserName } from "../constant/validation";
import Loader from "../component/Loader";
import OTPInput from "./OTPInput";
import useStyles from "../assets/css";

const style = {
  textAlign: "center",
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 20,
  p: 2,
  outline: "none",
};

export default function LoginForgotModal({ forgotPassword, login, close }) {
  const otpFor = forgotPassword ? "forgotPassword" : "login";
  const classes = useStyles();
  const dispatch = useDispatch();
  const { otp, loading } = useSelector((state) => state?.auth);
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");

  const closeModal = () => {
    if (otp || loading) dispatch(resetOtp());
    setUserName("");
    setError("");
    close();
  };

  const handleInputUserName = (e) => {
    let userName = e.target.value;
    setUserName(userName);
    setError(checkUserName(userName));
  };

  const handleGenerateOtp = () =>
    dispatch(
      generateOtp(
        isNaN(userName)
          ? { email: userName, otpFor: otpFor }
          : { phone: userName, otpFor: otpFor }
      )
    );

  const inputUserName = () => {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: 200,
        }}
      >
        <h2>Enter Email / Mobile</h2>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <TextField
            style={{ width: 280, outline: "#457b9d" }}
            variant="outlined"
            id="mobileNumber"
            label="Email/Mobile"
            onChange={handleInputUserName}
            name="userName"
            autoComplete="userName"
            autoFocus
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {isNaN(userName) ? (
                    <Email style={{ color: "#457b9d" }} />
                  ) : (
                    "+91 |"
                  )}{" "}
                </InputAdornment>
              ),
            }}
          />
          {error ? <div className={classes.error}>{error}</div> : null}
        </div>

        <Button
          onClick={handleGenerateOtp}
          disabled={!userName || error || loading}
          className={classes.submit}
        >
          {loading ? (
            <Loader height={15} width={8} color={"#fff"} />
          ) : (
            "Get OTP"
          )}
        </Button>
      </div>
    );
  };

  return forgotPassword || login ? (
    <Modal
      open={forgotPassword || login}
      onClose={() => false}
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
          <div onClick={closeModal} className={classes.closeIcon}>
            <CloseIcon />
          </div>
        </div>

        {otp ? (
          <OTPInput
            body={
              isNaN(userName)
                ? { email: userName, otpFor: otpFor }
                : { phone: userName, otpFor: otpFor }
            }
          />
        ) : (
          inputUserName()
        )}
      </Box>
    </Modal>
  ) : null;
}
