import { Button } from "@material-ui/core";
import useStyles from "../assets/css";
import Countdown from "react-countdown";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";
import OtpInput from "react-otp-input";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, verifyAndUpdate } from "../redux/action/authAction";
import Loader from "./Loader";
import ResetPassword from "../pages/auth/ResetPassword";

export default function OTPInput({ body }) {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state?.auth);
  const { items, price, discount, totalAmount } = useSelector(
    (state) => state?.cart
  );
  const [otpMsg, setOtpMsg] = useState("");
  const [getOtpInput, setOtpInput] = useState("");
  const [formFields, setFormFields] = useState({
    password: body?.password || "",
    cnfPassword: "",
  });
  const [button, disableSubmit] = useState(true);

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
    else setOtpMsg("Input all four characters");
  };

  const handleSubmit = () => {
    dispatch(
      verifyAndUpdate({
        ...body,
        password: formFields.password,
        cartItems: JSON.stringify(items),
        price: price,
        discount: discount,
        totalAmount: totalAmount,
        otp: getOtpInput,
      })
    );
  };

  const handleGenerateOtp = () => dispatch(generateOtp(body));

  const renderer = ({ minutes, seconds, completed }) => {
    if (completed) {
      // Render a completed state
      return (
        <Button style={{ color: "red" }} onClick={handleGenerateOtp}>
          Resend OTP
        </Button>
      );
    } else {
      // Render a countdown
      return (
        <span>
          0{minutes}:{seconds}
        </span>
      );
    }
  };

  /************ Countdown Timer Start  *************/

  const [data, setData] = useState({ date: Date.now(), delay: 30000 });
  const wantedDelay = 30000;

  const getLocalStorageValue = (s) => localStorage.getItem(s);

  const showCountDown = () => (
    <Countdown
      date={data.date + data.delay}
      onStart={(delta) => {
        if (localStorage.getItem("end_date") == null)
          localStorage.setItem(
            "end_date",
            JSON.stringify(data.date + data.delay)
          );
      }}
      onComplete={() => {
        if (localStorage.getItem("end_date") != null)
          localStorage.removeItem("end_date");
      }}
      renderer={renderer}
    />
  );

  useEffect(() => {
    const savedDate = getLocalStorageValue("end_date");
    if (savedDate != null && !isNaN(savedDate)) {
      const currentTime = Date.now();
      const delta = parseInt(savedDate, 10) - currentTime;

      if (delta > wantedDelay) {
        if (localStorage.getItem("end_date").length > 0)
          localStorage.removeItem("end_date");
      } else {
        setData({ date: currentTime, delay: delta });
      }
    }
  }, []);

  /************ Countdown Timer End  *************/

  return (
    <div>
      <h2>Enter Verification Code</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <span style={{ margin: 20 }}>
          OTP sent to{" "}
          {body.email ? `email ${body.email}` : `mobile +91${body.phone}`}
        </span>
        {body.otpFor === "forgotPassword" ? (
          <ResetPassword
            verify={disableSubmit}
            formFields={formFields}
            setFormFields={setFormFields}
          />
        ) : null}
        <OtpInput
          value={getOtpInput}
          onChange={handleOtpInput}
          inputStyle="inputStyle"
          separator={<span>-</span>}
        />
        <div>
          {getOtpInput.length !== 4 ? (
            <div className={classes.error}>{otpMsg}</div>
          ) : null}
          <div style={{ marginTop: 10 }}>waiting for OTP</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {showCountDown()}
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
          disabled={
            getOtpInput.length !== 4 ||
            (body.otpFor === "forgotPassword" && button)
          }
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
    </div>
  );
}
