import React, { useEffect, useState } from "react";
import TextField from "@material-ui/core/TextField";
import { useDispatch, useSelector } from "react-redux";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import InputAdornment from "@material-ui/core/InputAdornment";
import "../../assets/css";
import { Email, Visibility } from "../../assets/icons";
import Button from "@material-ui/core/Button";
import Header from "../../component/Header";
import { handleUserSingIn } from "../../redux/action/authAction";
import { checkPassword, checkUserName } from "../../constant/validation";
import { useHistory } from "react-router-dom";
import Loader from "../../component/Loader";
import LoginForgotModal from "../../component/LoginForgotModal";

const useStyles = makeStyles((theme) => ({
  root: {
    height: "100vh",
  },
  image: {
    backgroundImage:
      "url(https://images.unsplash.com/photo-1542751371-adc38448a05e?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80)",
    backgroundRepeat: "no-repeat",
    backgroundColor:
      theme.palette.type === "light"
        ? theme.palette.grey[50]
        : theme.palette.grey[900],
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  paper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main,
  },
  form: {
    width: "100%", // Fix IE 11 issue.

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  otpfield: {
    width: "38px",
    marginRight: "10px",
    paddingLeft: " 12px",
    height: "40px",
  },
  textStyles2: {
    color: "red",
    display: "flex",
    fontSize: 10,
    fontFamily: 'Georgia,Times,"Times New Roman", serif',
    justifyContent: "center",
  },

  registerText: {
    color: "grey",
    fontSize: 14,
  },
  registerButton: {
    fontSize: 14,
    color: "#green",
    "&:hover": {
      color: "#457b9d",
      cursor: "pointer",
    },
  },
  forgotPasswordButton: {
    fontSize: 12,
    color: "gray",
    textTransform: "none",
    "&:hover": {
      color: "#457b9d",
    },
  },
}));

export default function SignIn() {
  const classes = useStyles();
  const history = useHistory();
  const [inputs, setInputs] = useState({ userName: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState(null);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [login, setLogin] = useState(false);

  let dispatch = useDispatch();

  const { reload, loading } = useSelector((state) => state?.auth);
  const { items, price, discount, totalAmount } = useSelector(
    (state) => state?.cart
  );

  useEffect(() => {
    if (reload) {
      window.location.reload();
    }
  }, [reload]);

  const closeModal = () => {
    setForgotPassword(false);
    setLogin(false);
  };

  const handleSignIn = () => {
    if (handleValidations())
      dispatch(
        handleUserSingIn({
          userName: inputs.userName,
          password: inputs.password,
          cartItems: JSON.stringify(items),
          price: price,
          discount: discount,
          totalAmount: totalAmount,
        })
      );
  };

  const handleValidations = () => {
    let error = {
      userName: checkUserName(inputs.userName),
      password: checkPassword(inputs.password),
    };
    if (error.userName || error.password) {
      setErrors(error);
      return false;
    } else {
      setErrors(null);
      return true;
    }
  };

  const handleChange = (e) => {
    setInputs((inputs) => ({
      ...inputs,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <Header mode={localStorage.getItem("mode") || "rent"} />
      <div style={{ padding: 10 }}>
        <Grid container component="main" className={classes.root}>
          <Grid item xs={false} sm={4} md={7} className={classes.image} />
          <Grid
            item
            xs={12}
            sm={8}
            md={5}
            component={Paper}
            elevation={6}
            square
          >
            <div className={classes.paper}>
              <img
                alt={""}
                src={"/registrationlogo.png"}
                style={{ width: 60, margin: 25 }}
              />

              <Typography component="h1" variant="h5">
                Sign In
              </Typography>
              <div style={{ display: "flex", margin: 10 }}>
                Sign in to access your Orders, Offers, Wishlist.
              </div>
              <form className={classes.form}>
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
                    margin="normal"
                    required
                    id="mobileNumber"
                    label="Email/Mobile"
                    onChange={handleChange}
                    name="userName"
                    autoComplete="userName"
                    autoFocus
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          {isNaN(inputs.userName) ? (
                            <Email style={{ color: "#457b9d" }} />
                          ) : (
                            "+91 |"
                          )}{" "}
                        </InputAdornment>
                      ),
                    }}
                  />
                  {errors?.userName ? (
                    <div className={classes.textStyles2}>
                      {errors?.userName}
                    </div>
                  ) : null}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                  }}
                >
                  <TextField
                    type={showPassword ? "text" : "password"}
                    variant="outlined"
                    margin="normal"
                    required
                    style={{ width: 280 }}
                    id="password"
                    label="Password"
                    onChange={handleChange}
                    name="password"
                    autoComplete="password"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          {" "}
                          <Visibility
                            style={{ color: "#457b9d" }}
                            onClick={() => setShowPassword(!showPassword)}
                          />{" "}
                        </InputAdornment>
                      ),
                    }}
                  />
                  {errors?.password ? (
                    <div className={classes.textStyles2}>
                      {errors?.password}
                    </div>
                  ) : null}
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Button
                      className={classes.forgotPasswordButton}
                      onClick={() => setForgotPassword(true)}
                    >
                      Forgotten password ?
                    </Button>
                  </div>
                </div>
                {loading ? (
                  <Loader height={15} width={8} color={"#fff"} />
                ) : (
                  <Button
                    style={{
                      background: "#457b9d",
                      color: "#FFF",
                      borderRadius: 5,
                      margin: 10,
                      width: 270,
                      height: 30,
                      cursor: "pointer",
                    }}
                    onClick={handleSignIn}
                  >
                    SIGN-IN
                  </Button>
                )}
                <div className={classes.registerText}>
                  not registered yet?{" "}
                  <u
                    onClick={() => history.push("/sign_up")}
                    className={classes.registerButton}
                  >
                    Register now
                  </u>
                </div>
                <button
                  style={{
                    margin: 50,
                    width: 270,
                    height: 30,
                    cursor: "pointer",
                  }}
                  onClick={() => setLogin(true)}
                >
                  {forgotPassword
                    ? "Get an OTP on your phone"
                    : "Login with OTP"}
                </button>
              </form>
            </div>
          </Grid>
        </Grid>
        <LoginForgotModal
          forgotPassword={forgotPassword}
          login={login}
          close={closeModal}
        />
      </div>
    </>
  );
}
