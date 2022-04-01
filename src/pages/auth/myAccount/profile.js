import { useRef, useState } from "react";
import { Avatar, Button, Grid } from "../../../assets/elements";
import useStyles from "../../../assets/css";
import { useDispatch, useSelector } from "react-redux";
import { serverURL } from "../../../config";
import { UpdateProfileImage } from "../../../redux/action/authAction";
import Loader from "../../../component/Loader";

import AccountContainer from "./Layout";
import Form from "../../../component/Form";

const MyProfile = (props) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state?.auth);

  const [image, setImage] = useState(user.picture);
  const [uploading, setUploading] = useState(false);

  const inputFile = useRef(null);
  const onButtonClick = () => inputFile.current.click();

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

  const view = () => (
    <Grid
      container
      spacing={3}
      style={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Grid item xs={12} sm={4} className={classes.userProfileImage}>
        <div>
          <Avatar
            src={image && !uploading ? `${serverURL}/images/${image}` : ""}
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
          className={classes.submit}
        >
          Upload image
        </Button>
      </Grid>
      <Grid item xs={12} sm={8}>
        <form className={classes.userProfileForm}>
          <Grid container spacing={2}>
            <Form />
          </Grid>
        </form>
      </Grid>
    </Grid>
  );
  return <AccountContainer child={view} path={props.match.path} />;
};

export default MyProfile;
