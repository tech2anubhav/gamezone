import { Divider, Paper } from "../assets/elements";
import React from "react";
import { useSelector } from "react-redux";
import { useHistory } from "react-router";
import useStyles from "../assets/css";
import { serverURL } from "../config/index";
import { changeItem } from "./Common";
import { sliderSettings } from "../constant/defaultValues";
import Slider from "react-slick";
import Loader from "./Loader";

export const ProductSlider = ({ type, categoryName, categoryID }) => {
  const classes = useStyles();

  const consoles = useSelector((state) => state?.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);

  const consoleLoading = useSelector((state) => state?.subcategories?.loading);
  const gameLoading = useSelector((state) => state?.games?.loading);
  const accessoryLoading = useSelector((state) => state?.accessories?.loading);

  const history = useHistory();

  const getItem =
    type === "CONSOLES" ? consoles : type === "GAMES" ? games : accessories;

  const showOffers = () => {
    return (
      categoryID
        ? getItem?.filter((item) => item.categoryid.toString() === categoryID)
        : getItem
    )?.map((item, index) => {
      const itemName =
        type === "CONSOLES"
          ? item?.subcategoryname
          : type === "GAMES"
          ? item?.gamename
          : item?.accessoryname;
      return (
        <div
          style={{
            width: 200,
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            margin: 5,
          }}
          key={index}
          onClick={() => changeItem(item, history)}
        >
          <Paper elevation={3} className={classes.paperstyle}>
            <div
              style={{
                margin: 0,
                padding: 10,
                cellSpacing: "30px",
                cellPadding: "100px",
              }}
              className={classes.imageView}
            >
              <img
                alt={itemName}
                src={`${serverURL}/images/${item?.picture}`}
                width="150"
              />
            </div>
            <div style={{ fontSize: 14, fontWeight: "bold", padding: 10 }}>
              {itemName.length <= 20
                ? itemName.toUpperCase()
                : itemName.slice(0, 18).toUpperCase() + ".."}
            </div>
            <div style={{ fontSize: 16, padding: 10 }}>
              Day Price: <s>&#8377;{item.rentamt}</s>{" "}
              <span>
                <b>&#8377; {item.offer}</b>
              </span>
            </div>
            <div style={{ fontSize: 16, padding: 10 }}>
              <span style={{ color: "green" }}>
                <b>You save </b>
              </span>
              <b>&#8377; {item.rentamt - item.offer}</b>
            </div>
          </Paper>
        </div>
      );
    });
  };

  return (
    <>
      <div
        style={{
          justifyContent: window.location.pathname.includes("view")
            ? "flex-start"
            : "center",
          letterSpacing: 0.2,
        }}
        className={classes.textStyles}
      >
        {window.location.pathname.includes("view") ? (
          <span style={{ color: "rgb(18, 137, 167)" }}>
            {" "}
            Recommended For You
          </span>
        ) : categoryName ? (
          `${categoryName} - ${type}`
        ) : (
          `TOP ${type} OFFERS`
        )}
      </div>
      <Divider style={{ marginTop: 5, marginBottom: 5 }} />
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* type === "console" && consoleLoading */}
        {(consoleLoading && type === "CONSOLES") ||
        (gameLoading && type === "GAMES") ||
        (accessoryLoading && type === "ACCESSORIES") ? (
          <div className={classes.sliderLoader}>
            <Loader height={50} width={10} />
          </div>
        ) : (
          <div style={{ width: "98%" }}>
            <Slider {...sliderSettings}>{showOffers()}</Slider>
          </div>
        )}
      </div>
    </>
  );
};
