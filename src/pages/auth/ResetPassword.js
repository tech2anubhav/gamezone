import { useState } from "react";
import { Grid, InputAdornment, TextField } from "../../assets/elements";
import useStyles from "../../assets/css";
import { Visibility } from "../../assets/icons";
import { checkCnfPassword, checkPassword } from "../../constant/validation";

const ResetPassword = ({ verify, formFields, setFormFields }) => {
  const classes = useStyles();
  const [errors, setErrors] = useState(formFields);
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
    let errors = {};
    if (key === "password") {
      errors["password"] = checkPassword(value);
      errors["cnfPassword"] = checkCnfPassword(
        formFields.cnfPassword,
        value === formFields.cnfPassword
      );
    } else {
      errors["password"] = checkPassword(formFields.password);
      errors["cnfPassword"] = checkCnfPassword(
        value,
        value === formFields.password
      );
    }
    setErrors(errors);
    verify(errors.password || errors.cnfPassword);
  };

  return (
    <form className={classes.userProfileForm} style={{ marginBottom: 20 }}>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={12} className={classes.inputWithError}>
          <TextField
            value={formFields.password}
            type="password"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            autoComplete="password"
            id="password"
            label="Password"
            onChange={handleInputChange}
            name="password"
          />
          {errors?.password ? (
            <div className={classes.error}>{errors?.password}</div>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={12} className={classes.inputWithError}>
          <TextField
            value={formFields.cnfPassword}
            type={showPassword ? "text" : "password"}
            variant="outlined"
            margin="normal"
            fullWidth
            required
            autoComplete="cnfPassword"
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
