import { Box, Modal } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import useStyles from "../assets/css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetOtp } from "../redux/action/authAction";
import OTPInput from "./OTPInput";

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

export default function OTPModal({ user }) {
  const classes = useStyles();
  const dispatch = useDispatch();

  const { otp } = useSelector((state) => state?.auth);
  const { token } = useSelector((state) => state?.auth?.user);
  const [otpModal, setOtpModal] = useState(false);

  const open = () => setOtpModal(true);
  const close = () => {
    otp && dispatch(resetOtp());
    setOtpModal(false);
  };

  useEffect(() => {
    if (otp) open();
    else close();
  }, [otp]); // eslint-disable-line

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
        <OTPInput
          body={{ ...user, otpFor: token ? "updateProfile" : "register" }}
        />
      </Box>
    </Modal>
  );
}
