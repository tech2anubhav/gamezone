import React, { useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Divider from "@material-ui/core/Divider";
import Paper from "@material-ui/core/Paper";
import { serverURL } from "../config/index";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useSelector } from "react-redux";
import { Grid } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import { changeItem } from "../component/Common";
import { useHistory } from "react-router";

const useStyles = makeStyles((theme) => ({
  root: {
    padding: 10,
    display: "flex",
    flexDirection: "column",
  },
  paperstyle: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    padding: 10,
    width: 210,
    height: 310,
    margin: 10,
    borderRadius: 10,
    flexDirection: "column",
  },
  imageview: {
    width: 150,
    height: 120,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    margin: 2,
    cursor: "pointer",

    "&:hover": {
      transform: "scale(1.25)",
      transition: "all 0.5s ease 0s",
    },
  },
  arrowstyle: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
}));

export default function Consolelist(props) {
  const classes = useStyles();
  const [categoryName, setCategoryName] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [rent, setRent] = useState(JSON.parse(localStorage.getItem("rent")));
  let cart = useSelector((state) => state.cart);
  let categoryid = props.match.params.categoryID;

  const categories = useSelector((state) => state?.categories?.data);
  const consoles = useSelector((state) => state?.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);

  const history = useHistory();

  let settings = {
    dots: false,
    infinite: true,
    speed: 1500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
  };

  // const openDrawer = () => {
  //   setDrawer(!drawer);
  // };

  // const turnRentOn = () => {
  //   localStorage.setItem("rent", "true");
  //   setRent(true);
  // };
  // const turnPlayOn = () => {
  //   localStorage.setItem("rent", "false");
  //   setRent(false);
  // };

  const showslider = () => {
    return categories?.map((item, index) => {
      return (
        <div key={index}>
          <img
            alt={""}
            src={`${serverURL}/images/${item.ad}`}
            width="100%"
            height="300px"
          />
        </div>
      );
    });
  };

  const showItem = (type) => {
    return (
      type === "console" ? consoles : type === "game" ? games : accessories
    )?.map((item, index) => {
      const itemName =
        type === "console"
          ? item?.subcategoryname
          : type === "game"
          ? item?.gamename
          : item?.accessoryname;
      return (
        <Grid item xs key={index}>
          <Paper elevation={3} className={classes.paperstyle}>
            <div className={classes.imageview} style={{ cursor: "default" }}>
              <img
                alt={""}
                src={`${serverURL}/images/${item?.picture}`}
                width="150"
              />
            </div>

            <div style={{ fontSize: 16, padding: 10 }}>
              {itemName?.length < 18
                ? itemName?.toUpperCase()
                : itemName?.substring(0, 15) + ".."}
            </div>

            <div style={{ fontSize: 16, padding: 10 }}>
              Day Price: <s>&#8377; {item?.rentamt}</s>{" "}
              <span>
                <b> &#8377; {item?.offer}</b>
              </span>
            </div>

            <div style={{ fontSize: 16, padding: 10 }}>
              <span style={{ color: "green" }}>
                <b>You Save</b>
                <span>
                  <b> &#8377; {item?.rentamt - item?.offer}</b>
                </span>
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                style={{
                  background: "#1e6b7b",
                  color: "#FFF",
                  fontSize: 12,
                  width: 180,
                }}
                onClick={() => changeItem(item, cart, history)}
              >
                GOTO PRODUCT
              </Button>
            </div>
          </Paper>
        </Grid>
      );
    });
  };

  useEffect(function () {
    window.scrollTo(0, 0);
    // eslint-disable-next-line
  }, []);

  return (
    <div style={{ overflow: "hidden" }}>
      {!drawer ? (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ width: "100%" }}>
              <Slider {...settings}>{showslider()}</Slider>
            </div>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#636e72",
              fontWeight: "normal",
              display: "flex",
              letterSpacing: "2px",
              fontFamily: 'Georgia,Times,"Times New Roman",serif',
              justifyContent: "center",
              padding: 10,
            }}
          >
            {categoryName} Consoles
          </div>
          <Divider style={{ marginTop: 5, marginBottom: 5 }} />
          <Grid container spacing={1} style={{ textAlign: "-webkit-center" }}>
            {showItem("console")}
          </Grid>
          <div
            style={{
              fontSize: 28,
              color: "#636e72",
              fontWeight: "normal",
              display: "flex",
              letterSpacing: "2px",
              fontFamily: 'Georgia,Times,"Times New Roman",serif',
              justifyContent: "center",
              padding: 10,
            }}
          >
            {categoryName} Games
          </div>
          <Divider style={{ marginTop: 5, marginBottom: 5 }} />
          <Grid container spacing={1} style={{ textAlign: "-webkit-center" }}>
            {showItem("game")}
          </Grid>
          <div
            style={{
              fontSize: 28,
              color: "#636e72",
              fontWeight: "normal",
              display: "flex",
              letterSpacing: "2px",
              fontFamily: 'Georgia,Times,"Times New Roman",serif',
              justifyContent: "center",
              padding: 10,
            }}
          >
            {categoryName} Accessories
          </div>
          <Divider style={{ marginTop: 5, marginBottom: 5 }} />
          <Grid container spacing={1} style={{ textAlign: "-webkit-center" }}>
            {showItem("accessory")}
          </Grid>
        </>
      ) : (
        <></>
      )}
    </div>
  );
}
