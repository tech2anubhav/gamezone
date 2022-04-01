import React, { useEffect } from "react";
import { serverURL } from "../../config/index";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useSelector } from "react-redux";
import Header from "../../component/Header";
import { ProductSlider } from "../../component/ProductSlider";

export default function ProductList(props) {
  const { categoryName, categoryID } = props?.match?.params;
  const categories = useSelector((state) => state?.categories?.data);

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

  useEffect(
    function () {
      window.scrollTo(0, 0);
      // eslint-disable-next-line
    },
    [categoryID]
  );

  return (
    <div style={{ overflow: "hidden" }}>
      <Header mode={localStorage.getItem("mode") || "rent"} />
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
      <ProductSlider
        type={"CONSOLES"}
        categoryName={categoryName}
        categoryID={categoryID}
      />
      <ProductSlider
        type={"GAMES"}
        categoryName={categoryName}
        categoryID={categoryID}
      />
      <ProductSlider
        type={"ACCESSORIES"}
        categoryName={categoryName}
        categoryID={categoryID}
      />
    </div>
  );
}
