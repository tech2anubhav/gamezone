import { useRef, useState } from "react";
import { Avatar, Button, Grid, TextField } from "@material-ui/core";
import useStyles from "../../../../assets/css";
import { NavigateNext } from "@material-ui/icons";
import Header from "../../../../component/Header";
import { useDispatch, useSelector } from "react-redux";
import InputAdornment from "@material-ui/core/InputAdornment";
import { Visibility } from "@material-ui/icons";
import { serverURL } from "../../../../config";
import { useHistory } from "react-router-dom";
import {
  UpdateProfileImage,
  UpdateUserProfile,
} from "../../../../redux/action/authAction";
import Loader from "../../../../component/Loader";
import {
  checkEmail,
  checkMobileNumber,
  checkName,
  checkPassword,
} from "../../../../constant/validation";

const MyProfile = () => {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state?.auth);

  const [changeColor, setChangeColor] = useState(false);
  const [errors, setErrors] = useState(null);
  const [formFields, setFormFields] = useState({
    name: `${user.firstName} ${user.lastName}` || "",
    email: user.email || "",
    phone: user.phone || "",
    password: user.password || "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [image, setImage] = useState(user.picture);
  const [uploading, setUploading] = useState(false);

  const inputFile = useRef(null);
  const onButtonClick = () => inputFile.current.click();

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

  const handleUpdateImage = async (e) => {
    if (e.target.files.length) {
      const imageData = new FormData();
      imageData.append("file", e.target.files[0]);
      imageData.append("name", e.target.files[0].name);
      imageData.append("phone", user.phone);
      let data = {
        image: imageData,
        callback: { loading: setUploading, setPreview: setImage },
      };

      setUploading(true);
      dispatch(UpdateProfileImage(data));
    }
  };

  const activateButton = () => {
    if (
      (formFields.name === `${user.firstName} ${user.lastName}` &&
        formFields.email === user.email &&
        formFields.phone === user.phone &&
        formFields.password === user.password) ||
      loading
    )
      return true;
    return false;
  };

  const handleValidations = () => {
    let error = {
      name: checkName(formFields.name),
      email: checkEmail(formFields.email),
      phone: checkMobileNumber(formFields.phone),
      password: checkPassword(formFields.password),
    };
    if (error.name || error.email || error.phone || error.password) {
      setErrors(error);
      return false;
    } else {
      setErrors(null);
      return true;
    }
  };

  const handleUserUpdate = async () => {
    const name = formFields.name.split(" ");
    const lName = name.pop();
    const fName = formFields.name.substring(
      0,
      formFields.name.indexOf(` ${lName}`)
    );
    const body = {
      firstName: fName,
      lastName: lName,
      email: formFields.email,
      phone: formFields.phone,
      password: formFields.password,
    };

    if (handleValidations()) dispatch(UpdateUserProfile(body));
  };

  return (
    <div style={{ overflow: "hidden" }}>
      <Header mode={localStorage.getItem("mode")} />
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: "70%" }} className={classes.gridContent2}>
          <div
            style={{
              width: "100%",
              justifyContent: "flex-start",
              alignItems: "center",
            }}
            className={classes.textStyles}
          >
            <div style={{ cursor: "pointer", color: changeColor && "#457b9d" }}>
              {changeColor ? (
                <u
                  onMouseOut={() => setChangeColor(false)}
                  onClick={() => history.push(`/my_account/${user.phone}`)}
                >
                  Your Account
                </u>
              ) : (
                <div onMouseOver={() => setChangeColor(true)}>Your Account</div>
              )}{" "}
            </div>{" "}
            <NavigateNext style={{ color: "#457b9d" }} />{" "}
            <div style={{ color: "#457b9d" }}>Login & Security</div>
          </div>
          <div
            style={{ width: "100%", marginTop: 20 }}
            className={classes.gridContent2}
          >
            <Grid
              container
              spacing={3}
              style={{
                width: "90%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Grid item xs={12} sm={4} className={classes.userProfileImage}>
                <div>
                  <Avatar
                    src={
                      image && !uploading ? `${serverURL}/images/${image}` : ""
                    }
                    style={{ height: 150, width: 150, marginBottom: 10 }}
                  >
                    {uploading ? (
                      <div style={{ zIndex: 1, position: "absolute" }}>
                        {" "}
                        <Loader height={30} width={10} />{" "}
                      </div>
                    ) : null}
                  </Avatar>
                </div>
                <input
                  onChange={handleUpdateImage}
                  className={classes.imageInput}
                  id="input-file"
                  type="file"
                  ref={inputFile}
                />
                <Button
                  type="button"
                  onClick={onButtonClick}
                  className={classes.addToCart}
                >
                  Upload image
                </Button>
              </Grid>
              <Grid item xs={12} sm={8} style={{ maxWidth: 600 }}>
                <form className={classes.userProfileForm}>
                  <div className={classes.inputWithError}>
                    <TextField
                      value={formFields.name}
                      type="text"
                      variant="outlined"
                      margin="normal"
                      fullWidth
                      required
                      id="name"
                      label="Full Name"
                      onChange={handleInputChange}
                      name="name"
                    />
                    {errors?.name ? (
                      <div className={classes.error}>{errors?.name}</div>
                    ) : null}
                  </div>
                  <div className={classes.inputWithError}>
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
                  </div>
                  <div className={classes.inputWithError}>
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
                  </div>
                  {errors?.phone ? (
                    <div className={classes.error}>{errors?.phone}</div>
                  ) : null}
                  <div className={classes.inputWithError}>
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
                  </div>
                  <Button
                    type="button"
                    className={classes.addToCart}
                    onClick={handleUserUpdate}
                    style={{ width: "100%", height: 40, marginTop: 20 }}
                    disabled={activateButton()}
                  >
                    {loading ? (
                      <Loader height={15} width={8} color={"#fff"} />
                    ) : (
                      "Save"
                    )}
                  </Button>
                </form>
              </Grid>
            </Grid>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
