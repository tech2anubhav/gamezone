import { Button } from "@material-ui/core";
import useStyles from "../assets/css";
import Countdown from "react-countdown";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";
import OtpInput from "react-otp-input";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, verifyAndUpdate } from "../redux/action/authAction";
import Loader from "./Loader";
import ResetPassword from "../pages/auth/ResetPassword";

export default function OTPInput({ body }) {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { otp, loading } = useSelector((state) => state?.auth);
  const [otpMsg, setOtpMsg] = useState("");
  const [getOtpInput, setOtpInput] = useState("");

  const [button, activateButton] = useState(true);

  const buttonText =
    "Verify & " +
    (body.otpFor === "login"
      ? "Login"
      : body.otpFor === "register"
      ? "Register"
      : body.otpFor === "updateProfile"
      ? "Update"
      : "Reset");

  const handleOtpInput = (otp) => {
    setOtpInput(otp);
    if (otp.length === 4) setOtpMsg("");
  };

  const handleSubmit = () => {
    dispatch(verifyAndUpdate({ ...body, otp: getOtpInput }));
  };

  const handleGenerateOtp = () => dispatch(generateOtp(body));

  const OTP = () => {
    const ResendButton = () => (
      <Button style={{ color: "red" }} onClick={handleGenerateOtp}>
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
          OTP sent to{" "}
          {body.email ? `email ${body.email}` : `mobile +91${body.phone}`}
        </span>
        <ResetPassword verify={activateButton} />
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
          disabled={getOtpInput.length !== 4 || button}
          onClick={handleSubmit}
          startIcon={<VerifiedUserIcon />}
        >
          {loading ? (
            <Loader height={15} width={8} color={"#fff"} />
          ) : (
            buttonText
          )}
        </Button>
      </div>
    );
  };

  return (
    <div>
      <h2>Enter Verification Code</h2>
      <OTP />
    </div>
  );
}
