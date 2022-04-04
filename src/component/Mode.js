import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import { Button } from "../assets/elements";
import useStyles from "../assets/css";
import { changeItem } from "./Common";

const ModeButton = (props) => {
  const { view, product } = props;
  const classes = useStyles();
  const history = useHistory();

  const [mode, setMode] = useState(props.mode);

  const turnRentOn = () => {
    if (
      !localStorage.getItem("mode") ||
      localStorage.getItem("mode") === "play"
    ) {
      localStorage.setItem("mode", "rent");
      setMode("rent");
      if (product) {
        changeItem(product, history, "rent");
      }
    }
  };

  const turnPlayOn = () => {
    const pathname = window.location.pathname;
    if (pathname.includes("/console") || pathname.includes("/accessory"))
      toast.warn("select a game to play");
    else if (localStorage.getItem("mode") === "rent") {
      localStorage.setItem("mode", "play");
      setMode("play");
      if (product) {
        changeItem(product, history, "play");
      }
    }
  };

  useEffect(() => {
    setMode(props.mode);
  }, [props.mode]); // eslint-disable-line

  return (
    <div
      className={
        view === "desktop" ? classes.sectionDesktop : classes.sectionMobile
      }
      style={{
        marginLeft: 30,
        background: "#fff",
        borderRadius: 20,
        border: `2px solid ${view === "desktop" ? "#fff" : "cyan"}`,
      }}
    >
      {mode === "rent" ? (
        <>
          <Button className={classes.modeButtonActive} onClick={turnRentOn}>
            <strong>RENT</strong>
          </Button>
          <Button className={classes.modeButton} onClick={turnPlayOn}>
            <strong>PLAY</strong>
          </Button>
        </>
      ) : (
        <>
          <Button className={classes.modeButton} onClick={turnRentOn}>
            <strong>RENT</strong>
          </Button>
          <Button className={classes.modeButtonActive} onClick={turnPlayOn}>
            <strong>PLAY</strong>
          </Button>
        </>
      )}
    </div>
  );
};
export default ModeButton;
