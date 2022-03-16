import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Divider from "@material-ui/core/Divider";
import { serverURL } from "../config/index";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Grid } from "@material-ui/core";
import useStyles from "../assets/css";
import Loader from "../component/Loader";
import { ProductSlider } from "../component/ProductSlider";
import Header from "../component/Header";

export default function Home(props) {
  const classes = useStyles();

  const categories = useSelector((state) => state?.categories);
  const { loading } = useSelector((state) => state?.categories);

  let settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  let consolers = {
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

  const showCategories = () =>
    loading ? (
      <Loader />
    ) : (
      categories?.data?.map((item, index) => (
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
          key={index}
          onClick={() =>
            props?.history?.push(`/product_list/${item.categoryid}`)
          }
        >
          <img
            alt={""}
            src={`${serverURL}/images/${item.icon}`}
            {...consolers}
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
      ))
    );

  useEffect(function () {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ overflow: "hidden" }}>
      <Header mode={localStorage.getItem("mode") || "rent"} />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "100%" }}>
          <Slider {...settings}>
            {categories?.data?.map((item, index) => (
              <img
                key={index}
                alt={""}
                src={`${serverURL}/images/${item?.ad}`}
                width="100%"
              />
            ))}
          </Slider>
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
              {loading ? (
                <div className={classes.sliderLoader}>
                  <Loader height={50} width={10} />
                </div>
              ) : (
                showCategories()
              )}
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
    </div>
  );
}
