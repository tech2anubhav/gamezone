import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import "./styles.css";
import Header from "../../component/Header";
import Form from "../../component/Form";

const useStyles = makeStyles((theme) => ({
  root: {
    height: "100vh",
  },
  image: {
    backgroundImage:
      "url(https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=750&q=80)",
    backgroundRepeat: "no-repeat",
    backgroundColor:
      theme.palette.type === "light"
        ? theme.palette.grey[50]
        : theme.palette.grey[900],
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  paper: {
    margin: theme.spacing(0.1, 4),
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  form: {
    width: "100%", // Fix IE 11 issue.
    marginTop: theme.spacing(1),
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
}));

export default function SignUp(props) {
  const classes = useStyles();

  return (
    <div>
      <Header mode={localStorage.getItem("mode")} />
      <div style={{ padding: 20 }}>
        <Grid container component="main" className={classes.root}>
          <CssBaseline />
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
                src="/registrationlogo.png"
                style={{ width: 60, margin: 25 }}
              />

              <Typography component="h1" variant="h5">
                Sign up
              </Typography>
              <Typography component="h4">Please enter your details</Typography>
              <Form />
            </div>
          </Grid>
        </Grid>
      </div>
    </div>
  );
}
