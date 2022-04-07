import React, { useEffect, useRef, useState } from "react";
import { getData, postData, serverURL } from "../../config/index";
import renderHTML from "react-render-html";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { ArrowBackIosIcon, ArrowForwardIosIcon } from "../../assets/icons";
import { useDispatch, useSelector } from "react-redux";
import "react-tabs/style/react-tabs.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ProductSlider } from "../../component/ProductSlider";
import { getProduct } from "../../redux/action/productAction";
import ProductViewRent from "./ProductViewRent";
import ProductViewPlay from "./ProductViewPlay";
import Header from "../../component/Header";
import { useHistory } from "react-router-dom";
import Loader from "../../component/Loader";
import useStyles from "../../assets/css";
import { getCurrentDate } from "./Common";
import { Grid } from "../../assets/elements";
import { outOfStock } from "../../assets/images";

export default function ProductView(props) {
  const history = useHistory();
  const classes = useStyles();
  let consoleSlider = useRef();
  let settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 1000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplaySpeed: 2000,
  };

  const productID = props.match.params.productID;
  const productType = props.match.params.productType;
  const productName = props.match.params.productName;
  const mode = props.match.params.mode;

  const product = useSelector((state) => state?.product?.data);
  const { error } = useSelector((state) => state?.product);
  const { loading } = useSelector((state) => state?.product);
  const { items } = useSelector((state) => state?.cart);

  const [refresh, setRefresh] = useState(false);
  const [startDate, setStartDate] = useState(getCurrentDate());
  const [documents, setDocuments] = useState("");
  const [tc, setTc] = useState("");
  const [productPictures, setProductPictures] = useState([]);
  const [getImage, setImage] = useState("");

  let dispatch = useDispatch();

  const fetchDocuments = async () => {
    let result = await getData("document/displayall");
    setDocuments(result[0].documents);
  };

  const fetchTC = async () => {
    let result = await getData("terms/displayall");
    setTc(result[0].conditioned);
  };

  const fetchProductPictures = async () => {
    let result = [];
    result = await postData(`${productType}picture/displaypic`, {
      id: productID,
    });

    setProductPictures(result);
  };

  const findProductInCart = () => {
    for (let i = 0; i < items?.length; i++) {
      if (productName + ` - ${mode}` === items[i].cart_item_id) return items[i];
    }
    return [];
  };

  useEffect(() => {
    let body = {};
    if (productType === "accessory")
      body = { accessoryid: productID, accessoryname: productName };
    else if (productType === "game")
      body = { gameid: productID, gamename: productName };
    else body = { subcategoryid: productID, subcategoryname: productName };

    dispatch(getProduct(body));

    !documents && fetchDocuments();
    !tc && fetchTC();
    fetchProductPictures();

    window.scrollTo(0, 0);
    // eslint-disable-next-line
  }, [productName]);

  useEffect(() => {
    product && setImage(product.picture);
  }, [product]);

  useEffect(() => {
    let itemInCart = findProductInCart();
    if (itemInCart?.duration) {
      setStartDate(
        mode === "rent" ? itemInCart.start_date : itemInCart.play_date
      );
    } else setStartDate(getCurrentDate());
  }, [mode, product]); // eslint-disable-line

  useEffect(() => {
    if (productType === "console" && mode === "play") {
      history.replace(`/productview/rent/console/${productName}/${productID}`);
    }
  }, []); // eslint-disable-line

  ////////////////////tabs///////////////////

  const showTabs = () => (
    <Tabs>
      <TabList style={{ display: "flex" }}>
        <Tab
          style={{
            fontWeight: "bold",
            fontSize: 20,
            letterSpacing: 1,
          }}
        >
          Description
        </Tab>
        <Tab style={{ fontWeight: "bold", fontSize: 20, letterSpacing: 1 }}>
          Terms & Condition
        </Tab>
        <Tab style={{ fontWeight: "bold", fontSize: 20, letterSpacing: 1 }}>
          Documents
        </Tab>
      </TabList>

      <TabPanel>
        <h2>{product?.description}</h2>
      </TabPanel>
      <TabPanel>
        <div>{renderHTML(tc)}</div>
      </TabPanel>
      <TabPanel>
        <div>{renderHTML(documents)}</div>
      </TabPanel>
    </Tabs>
  );
  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const showProductPictures = () => {
    let arr = [];
    arr[0] = (
      <div
        style={{
          padding: 10,
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
        }}
        key={0}
        onMouseEnter={() => setImage(product?.picture)}
      >
        <img
          alt={""}
          src={product && `${serverURL}/images/${product.picture}`}
          width={56}
          height={56}
        />
      </div>
    );
    productPictures?.forEach(function (product, index) {
      arr[index + 1] = (
        <div
          style={{
            padding: 10,
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
          }}
          key={index}
          onMouseEnter={() => setImage(product?.picture)}
        >
          <img
            alt={""}
            src={`${serverURL}/images/${product?.picture}`}
            width={56}
            height={56}
          />
        </div>
      );
    });
    return arr;
  };

  const handleNext = () => {
    consoleSlider.current.slickNext();
  };

  const handleBack = () => {
    consoleSlider.current.slickPrev();
  };

  return (
    <>
      <Header mode={mode} product={product} />
      {loading ? (
        <div className={classes.productLoader}>
          <Loader height={100} width={20} />
        </div>
      ) : error ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <ProductSlider
            type={
              productType === "accessory"
                ? "ACCESSORIES"
                : productType.toUpperCase() + "S"
            }
          />
        </div>
      ) : (
        <div style={{ overflow: "hidden", padding: 20 }}>
          <Grid container spacing={1}>
            <Grid item xs={12} sm={6}>
              <div
                style={{
                  padding: 15,
                  display: "flex",
                  justifyContent: "center",
                  alignProducts: "center",
                }}
              >
                <img
                  alt={""}
                  src={`${serverURL}/images/${getImage}`}
                  width="300"
                  height="300"
                />
              </div>

              {productPictures?.length < 4 ? (
                <div
                  style={{
                    marginBottom: 20,
                    display: "flex",
                    justifyContent: "center",
                    alignProducts: "center",
                  }}
                >
                  <div
                    style={{
                      width: "50%",
                      marginBottom: 20,
                      display: "flex",
                      justifyContent: "center",
                      alignProducts: "center",
                    }}
                  >
                    {showProductPictures()}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignProducts: "center",
                  }}
                >
                  <div
                    style={{
                      marginLeft: 10,
                      fontSize: "small",
                      cursor: "pointer",
                    }}
                  >
                    <ArrowBackIosIcon onClick={() => handleBack()} />
                  </div>
                  <div
                    style={{
                      padding: "30px 10px",
                      display: "flex",
                      justifyContent: "center",
                      alignProducts: "center",
                    }}
                  >
                    <div style={{ width: 350 }}>
                      <Slider {...settings} ref={consoleSlider}>
                        {showProductPictures()}
                      </Slider>
                    </div>
                  </div>
                  <div
                    style={{
                      marginRight: 10,
                      fontSize: "small",
                      cursor: "pointer",
                    }}
                  >
                    <ArrowForwardIosIcon onClick={() => handleNext()} />
                  </div>
                </div>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <div
                style={{
                  padding: 10,
                  fontSize: 20,
                  fontWeight: "bold",
                  letterSpacing: 1,
                }}
              >
                {product?.gamename} {product?.subcategoryname}{" "}
                {product?.accessoryname}
              </div>
              {product?.stock - product?.rented ? (
                <>
                  <div style={{ fontSize: 16, padding: 10 }}>
                    Price : <s>&#8377;{product?.rentamt}</s>{" "}
                    <span style={{ color: "green" }}>
                      <b>&#8377; {product?.offer}</b>
                    </span>
                  </div>

                  <div style={{ padding: 10 }}>
                    Availability : {product?.stock - product?.rented} in Stock
                  </div>

                  {mode === "rent" ? (
                    <ProductViewRent
                      findProductInCart={findProductInCart}
                      product={product}
                      productName={productName}
                      startDate={startDate}
                      setStartDate={setStartDate}
                      refresh={refresh}
                      setRefresh={setRefresh}
                    />
                  ) : (
                    <ProductViewPlay
                      findProductInCart={findProductInCart}
                      product={product}
                      productName={productName}
                      startDate={startDate}
                      setStartDate={setStartDate}
                      refresh={refresh}
                      setRefresh={setRefresh}
                    />
                  )}
                </>
              ) : (
                <img
                  alt="out of stock"
                  src={outOfStock}
                  width={300}
                  height={300}
                />
              )}
            </Grid>
          </Grid>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <ProductSlider
              type={
                productType === "accessory"
                  ? "ACCESSORIES"
                  : productType.toUpperCase() + "S"
              }
            />
          </div>

          <div style={{ width: "100%", marginTop: 50 }}>{showTabs()}</div>
        </div>
      )}
    </>
  );
}
