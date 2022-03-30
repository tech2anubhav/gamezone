import { useState } from "react";
import { Button, Grid, InputAdornment, TextField } from "@material-ui/core";
import useStyles from "../assets/css";
import { useDispatch, useSelector } from "react-redux";
import { Visibility } from "@material-ui/icons";
import Loader from "./Loader";
import { generateOtp, UpdateUserProfile } from "../redux/action/authAction";
import {
  checkCnfPassword,
  checkEmail,
  checkFirstName,
  checkLastName,
  checkMobileNumber,
  checkPassword,
} from "../constant/validation";
import OTPModal from "./OTPModal";

const Form = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [errors, setErrors] = useState(null);
  const { user, loading } = useSelector((state) => state?.auth);
  const { token = null } = user;
  const [formFields, setFormFields] = useState({
    firstName: `${user.firstName}` || "",
    lastName: `${user.lastName}` || "",
    email: user.email || "",
    phone: user.phone || "",
    password: user.password || "",
    cnfPassword: user.password || "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    let key = e.target.name;
    let value = e.target.value;
    if (key === "phone") {
      if (
        (!isNaN(parseFloat(value)) && isFinite(value) && value.length <= 10) ||
        !value
      ) {
        setFormFields((inputs) => ({
          ...inputs,
          [key]: value,
        }));
      }
    } else
      setFormFields((inputs) => ({
        ...inputs,
        [key]: value,
      }));
  };

  const handleValidations = () => {
    let error = {
      firstName: checkFirstName(formFields.firstName),
      lastName: checkLastName(formFields.lastName),
      email: checkEmail(formFields.email),
      phone: checkMobileNumber(formFields.phone),
      password: checkPassword(formFields.password),
      cnfPassword: checkCnfPassword(
        formFields.cnfPassword,
        formFields.password === formFields.cnfPassword
      ),
    };
    if (
      error.firstName ||
      error.lastName ||
      error.email ||
      error.phone ||
      error.password ||
      error.cnfPassword
    ) {
      setErrors(error);
      return false;
    } else {
      setErrors(null);
      return true;
    }
  };

  const handleProfileUpdate = async () => {
    if (handleValidations())
      dispatch(
        generateOtp({
          phone: formFields.phone,
          otpFor: token ? "updateProfile" : "registration",
        })
      );
  };

  const activateButton = () => {
    if (
      (formFields.firstName === `${user.firstName}` &&
        formFields.lastName === `${user.lastName}` &&
        formFields.email === user.email &&
        formFields.phone === user.phone &&
        formFields.password === user.password) ||
      loading
    )
      return true;
    return false;
  };

  return (
    <form className={classes.userProfileForm}>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={6} className={classes.inputWithError}>
          <TextField
            value={formFields.firstName}
            type="text"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="firstName"
            label="First Name"
            onChange={handleInputChange}
            name="firstName"
          />
          {errors?.firstName ? (
            <div className={classes.error}>{errors?.firstName}</div>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={6} className={classes.inputWithError}>
          <TextField
            value={formFields.lastName}
            type="text"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="lastName"
            label="Last Name"
            onChange={handleInputChange}
            name="lastName"
          />
          {errors?.lastName ? (
            <div className={classes.error}>{errors?.lastName}</div>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={12} className={classes.inputWithError}>
          <TextField
            value={formFields.email}
            type="text"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="email"
            label="Email Id"
            onChange={handleInputChange}
            name="email"
          />
          {errors?.email ? (
            <div className={classes.error}>{errors?.email}</div>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={12} className={classes.inputWithError}>
          <TextField
            value={formFields.phone}
            type="text"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="phone"
            label="Mobile No"
            onChange={handleInputChange}
            name="phone"
          />
          {errors?.phone ? (
            <div className={classes.error}>{errors?.phone}</div>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={6} className={classes.inputWithError}>
          <TextField
            value={formFields.password}
            type={showPassword ? "text" : "password"}
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="password"
            label="Password"
            onChange={handleInputChange}
            name="password"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {" "}
                  <Visibility
                    onClick={() => setShowPassword(!showPassword)}
                  />{" "}
                </InputAdornment>
              ),
              style: { cursor: "pointer" },
            }}
          />
          {errors?.password ? (
            <div className={classes.error}>{errors?.password}</div>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={6} className={classes.inputWithError}>
          <TextField
            value={formFields.cnfPassword}
            type={showPassword ? "text" : "password"}
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="cnfPassword"
            label="Confirm Password"
            onChange={handleInputChange}
            name="cnfPassword"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {" "}
                  <Visibility
                    onClick={() => setShowPassword(!showPassword)}
                  />{" "}
                </InputAdornment>
              ),
              style: { cursor: "pointer" },
            }}
          />
          {errors?.cnfPassword ? (
            <div className={classes.error}>{errors?.cnfPassword}</div>
          ) : null}
        </Grid>
        <Button
          type="button"
          className={classes.submit}
          onClick={handleProfileUpdate}
          style={{ width: "100%", height: 40, marginTop: 20 }}
          disabled={activateButton()}
        >
          {loading ? (
            <Loader height={15} width={8} color={"#fff"} />
          ) : (
            "Verify with OTP"
          )}
        </Button>
      </Grid>
      <OTPModal user={formFields} action={UpdateUserProfile} />
    </form>
  );
};

export default Form;
