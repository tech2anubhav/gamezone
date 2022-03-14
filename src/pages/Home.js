import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import IconButton from "@material-ui/core/IconButton";
import Divider from "@material-ui/core/Divider";
import { getData, serverURL } from "../config/index";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Grid } from "@material-ui/core";
import useStyles from "../assets/css";
import { getSubcategories } from "../redux/action/subcategoryAction";
import { getGames } from "../redux/action/gameAction";
import { ProductSlider } from "../component/ProductSlider";
import Loader from "react-spinners/ScaleLoader";
import { getAccessories } from "../redux/action/accessoryAction";

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <IconButton
      className={className}
      style={{
        ...style,
        position: "absolute",
        zIndex: 1,
        width: 50,
        height: 50,
        marginLeft: 7,
      }}
      onClick={onClick}
    />
  );
};

const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <IconButton
      className={className}
      style={{
        ...style,
        position: "absolute",
        zIndex: 1,
        width: 50,
        height: 50,
        marginRight: 7,
      }}
      onClick={onClick}
    />
  );
};

export default function Home(props) {
  const classes = useStyles();
  const dispatch = useDispatch();

  const categories = useSelector((state) => state?.categories);
  const { loading } = useSelector((state) => state?.categories);

  const consoles = useSelector((state) => state?.subcategories?.data);
  const consoleLoading = useSelector((state) => state?.subcategories?.loading);

  const games = useSelector((state) => state?.games?.data);
  const gameLoading = useSelector((state) => state?.games?.data);

  const accessories = useSelector((state) => state?.accessories?.loading);
  const accessoryLoading = useSelector((state) => state?.accessories?.loading);

  const [listConsole, setListConsole] = useState([]);
  const [listAccessory, setAccessory] = useState([]);
  const [listGame, setListGame] = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [rent, setRent] = useState(
    localStorage.getItem("rent")
      ? JSON.parse(localStorage.getItem("rent"))
      : true
  );
  let cart = useSelector((state) => state.cart);

  let settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  // let set = {
  //     dots: false,
  //     slidesToShow: getLength,
  //     slidesToScroll: 1,
  //     autoplay: true,
  //     responsive : [{
  //         breakpoint: 300,
  //         settings: {
  //             centerMode: true,
  //             display: "flex",
  //             width: 300,
  //             flexDirection: "column",
  //         }
  //     }]
  // };

  const itemsettings1 = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  let itemsettings2 = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  let consoleres = {
    display: "flex",
    centerMode: false,
    flexDirection: "column",
    responsive: [
      {
        breakpoint: 325,
        setting: {
          slidesToShow: 1,
          display: "flex",
          centerMode: false,
          flexDirection: "center",
          alignItems: "center",
          flexGrow: 1,
          maxWidth: "100 rem",
          height: "auto",
        },
      },
    ],
  };

  const fetchGamesOffers = async () => {
    let list = await getData("game/gamesoffers");

    setListGame(list);
  };

  const fetchConsoleOffers = async () => {
    let list = await getData("accessories/displayall");
    setListConsole(list);
  };

  const showSlider = () => {
    return categories?.data?.map((item, index) => {
      return (
        <div>
          <img alt={""} src={`${serverURL}/images/${item?.ad}`} width="100%" />
        </div>
      );
    });
  };

  const turnRentOn = () => {
    localStorage.setItem("rent", "true");
    setRent(true);
    return true;
  };
  const turnPlayOn = () => {
    localStorage.setItem("rent", "false");
    setRent(false);
    return true;
  };

  const openDrawer = () => {
    setDrawer(!drawer);
  };

  const showCategories = () => {
    return loading ? (
      <Loader />
    ) : (
      categories?.data?.map((item, index) => {
        return (
          <div
            style={{
              justifyContent: "center",
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
              padding: 10,
              margin: 5,
              cursor: "pointer",
            }}
            onClick={() =>
              props?.history?.push(`/product_list/${item.categoryid}`)
            }
          >
            <img
              alt={""}
              src={`${serverURL}/images/${item.icon}`}
              {...consoleres}
              width="40%"
              style={{
                justifyContent: "center",
                alignItems: "center",
                display: "wrap",
              }}
            />
            <div style={{ fontSize: 15, fontWeight: "bold", padding: 10 }}>
              {item.categoryname.toUpperCase()}
            </div>
          </div>
        );
      })
    );
  };

  useEffect(function () {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ overflow: "hidden" }}>
      {!drawer ? (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "100%" }}>
              <Slider {...settings}>{showSlider()}</Slider>
            </div>
          </div>

          <div className={classes.root}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div id="demo" className={classes.textStyles}>
                TOP CATEGORIES
              </div>
              <Grid item xs={12}>
                <Divider style={{ marginTop: 5, marginBottom: 5 }} />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: 5,
                  }}
                >
                  {showCategories()}
                </div>
              </Grid>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <ProductSlider type={"CONSOLES"} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <ProductSlider type={"GAMES"} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <ProductSlider type={"ACCESSORIES"} />
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
}
