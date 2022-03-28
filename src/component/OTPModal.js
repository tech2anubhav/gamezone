import { Box, Button, Modal } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import useStyles from "../assets/css";
import Countdown from "react-countdown";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";
import OtpInput from "react-otp-input";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, resetOtp } from "../redux/action/authAction";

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
  p: 4,
  outline: "none",
};

export default function OTPModal({ user, action }) {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { otp } = useSelector((state) => state?.auth);
  const { token } = useSelector((state) => state?.auth?.user);
  const [otpMsg, setOtpMsg] = useState("");
  const [getOtpInput, setOtpInput] = useState("");
  const [otpModal, setOtpModal] = useState(false);

  const open = () => setOtpModal(true);
  const close = () => {
    otp && dispatch(resetOtp());
    setOtpModal(false);
  };

  useEffect(() => {
    if (otp) open();
    else close();
  }, [otp]);

  const handleOtpInput = (otp) => {
    setOtpInput(otp);
    if (otp.length === 4) setOtpMsg("");
  };

  const handleSubmit = () => {
    if (otp !== getOtpInput) setOtpMsg("Invalid OTP");
    else
      dispatch(
        action({ ...user, otp_for: token ? "updateProfile" : "registration" })
      );
  };

  const OTP = () => {
    const ResendButton = () => (
      <Button
        style={{ color: "red" }}
        onClick={() => dispatch(generateOtp({ phone: user.phone }))}
      >
        Resend OTP
      </Button>
    );

    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <span style={{ marginBottom: 20 }}>
          OTP sent on mobile +91{"mobileNumber"}
        </span>
        <OtpInput
          value={getOtpInput}
          onChange={handleOtpInput}
          inputStyle="inputStyle"
          numInputs={4}
          separator={<span>-</span>}
        />
        <div>
          {otp !== getOtpInput ? (
            <div className={classes.textStyles2}>{otpMsg}</div>
          ) : (
            ""
          )}
          <div style={{ marginTop: 10 }}>waiting for otp</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Countdown date={Date.now() + 20000}>
              <ResendButton />
            </Countdown>
          </div>
        </div>
        <Button
          variant="contained"
          style={{
            background: "#457b9d",
            color: "#fff",
            width: "80%",
            margin: 10,
          }}
          disabled={getOtpInput.length !== 4}
          onClick={handleSubmit}
          startIcon={<VerifiedUserIcon />}
        >
          Verify
        </Button>
      </div>
    );
  };

  return !otpModal ? null : (
    <Modal
      open={otpModal}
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
          <div onClick={close} className={classes.closeIcon}>
            <CloseIcon />
          </div>
        </div>
        <h2>Enter Verification Code</h2>
        <OTP />
      </Box>
    </Modal>
  );
}
