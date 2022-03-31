import { useState } from "react";
import { Grid, InputAdornment, TextField } from "@material-ui/core";
import useStyles from "../../assets/css";
import { Visibility } from "@material-ui/icons";
import { checkCnfPassword, checkPassword } from "../../constant/validation";

const ResetPassword = ({ verify }) => {
  const classes = useStyles();
  const [errors, setErrors] = useState(null);
  const [formFields, setFormFields] = useState({
    password: "",
    cnfPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    let key = e.target.name;
    let value = e.target.value;

    setFormFields((inputs) => ({
      ...inputs,
      [key]: value,
    }));

    handleValidations(key, value);
  };

  const handleValidations = (key, value) => {
    let error = {
      password: checkPassword(key),
      cnfPassword: checkCnfPassword(
        value,
        key === "password"
          ? value === formFields.cnfPassword
          : key === "cnfPassword"
          ? value === formFields.password
          : ""
      ),
    };
    if (error.password || error.cnfPassword) {
      setErrors(error);
      verify(false);
      return;
    }
    verify(true);
  };

  return (
    <form className={classes.userProfileForm} style={{marginBottom: 20}}>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={6} className={classes.inputWithError}>
          <TextField
            value={formFields.password}
            type="password"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            id="password"
            label="Password"
            onChange={handleInputChange}
            name="password"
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
      </Grid>
    </form>
  );
};

export default ResetPassword;
