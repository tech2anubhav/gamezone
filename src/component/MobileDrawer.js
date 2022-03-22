import { useSelector } from "react-redux";
import useStyles from "../assets/css";
import CloseIcon from "@material-ui/icons/Close";
import { NavigateNext } from "@material-ui/icons";
import { useState } from "react";
import { serverURL } from "../config";
import { Button } from "@material-ui/core";
import ModeButton from "./Mode";
import { changeItem } from "./Common";
import { useHistory } from "react-router";

export default function MobileDrawer(props) {
  const classes = useStyles();
  const history = useHistory();
  const { drawer, mode, setDrawer } = props;

  const categories = useSelector((state) => state?.categories?.data);
  const userData = [];
  const consoles = useSelector((state) => state.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);
  // const cartItems = useSelector((state) => state?.cart?.items);

  const [catName, setCatName] = useState("");
  const [changeColor, setChangeColor] = useState(false);
  const [changeColor2, setChangeColor2] = useState(false);
  const [fetchNext, setFetchNext] = useState(false);
  const [fetchNext2, setFetchNext2] = useState(false);
  const [listAccessoryBC, setListAccessoryBC] = useState([]);
  const [listGameBC, setListGameBC] = useState([]);
  const [listSubCategoryBC, setListSubCategoryBC] = useState([]);
  const [product, setProduct] = useState("");

  const fetchCategoryData = (cid, cname) => {
    setCatName(cname);
    setListSubCategoryBC(consoles.filter((item) => item.categoryid === cid));
    setListGameBC(games.filter((item) => item.categoryid === cid));
    setListAccessoryBC(accessories.filter((item) => item.categoryid === cid));
    setFetchNext(!fetchNext);
  };

  const setDrawerItem = (product) => {
    setChangeColor(false);
    setChangeColor2(false);
    setProduct(product);
    setFetchNext2(true);
  };

  const showCategoryData = () => {
    return (
      product === "Consoles"
        ? listSubCategoryBC
        : product === "Games"
        ? listGameBC
        : listAccessoryBC
    ).map((item, index) => {
      let itemName =
        product === "Consoles"
          ? item.subcategoryname
          : product === "Games"
          ? item.gamename
          : item.accessoryname;
      return (
        <div style={{ width: "100%" }} key={index}>
          <div
            style={{
              marginLeft: 20,
              width: "90%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => {
              changeItem(item, history);
              setDrawer(!drawer);
            }}
          >
            <span>{itemName}</span>

            <img
              src={`${serverURL}/images/${item.picture}`}
              width="100px"
              height="100px"
              alt={itemName}
            />
          </div>
          <hr color={"aliceblue"} />
        </div>
      );
    });
  };

  const menuCategory = () =>
    categories?.map((item, index) => (
      <div style={{ width: "90%" }} key={index}>
        <Button
          className={classes.textStyles2}
          style={{
            width: "100%",
            color: "#000",
            marginRight: 25,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
          onClick={() => fetchCategoryData(item.categoryid, item.categoryname)}
        >
          <img
            alt={""}
            src={`${serverURL}/images/${item.icon}`}
            width="80"
            height="80"
          />
          <span>{item.categoryname}</span>
          <NavigateNext />
        </Button>
        {!index ? <hr color={"aliceblue"} width="100%" /> : null}
      </div>
    ));

  const handleFetchNext = (value) => {
    if (value === 1) {
      setFetchNext(false);
      setFetchNext2(false);
    } else setFetchNext2(false);

    setChangeColor(false);
    setChangeColor2(false);
  };

  return !drawer ? null : (
    <>
      <div
        style={{
          overflow: "hidden",
          borderTop: "10px solid #FFF",
          background: "#FFF",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 55,
          width: "100%",
          zIndex: 1,
        }}
        className={classes.secAppbarMobile}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <ModeButton view="mobile" mode={mode} product={props.product} />

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              width: "33%",
            }}
          >
            <CloseIcon
              style={{
                cursor: "pointer",
                marginBottom: 30,
                marginRight: 10,
              }}
              onClick={() => setDrawer(!drawer)}
            />
          </div>
        </div>
      </div>
      {!fetchNext ? (
        <div
          className={classes.textStyles2}
          style={{
            marginTop: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <span>POPULAR CATEGORIES</span>
          <hr color={"cyan"} width="100%" />
          {menuCategory()}
          <div style={{ width: "100%" }}>
            <hr color={"cyan"} width="100%" />
            <div
              style={{
                marginLeft: 20,
                marginTop: 20,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <a
                href={() => false}
                style={{ marginBottom: 10, cursor: "pointer" }}
              >
                Order Tracker
              </a>
              <a
                href={() => false}
                style={{ marginBottom: 10, cursor: "pointer" }}
              >
                Help & Customer Service
              </a>
              <a
                href={() => false}
                style={{ marginBottom: 10, cursor: "pointer" }}
              >
                Returns
              </a>
              {!Object.keys(userData).length ? (
                <a
                  href={() => false}
                  style={{ marginBottom: 10, cursor: "pointer" }}
                >
                  SignIn
                </a>
              ) : (
                <a
                  href={() => false}
                  style={{ marginBottom: 10, cursor: "pointer" }}
                >
                  My Account
                </a>
              )}
            </div>
          </div>
        </div>
      ) : !fetchNext2 ? (
        <div
          className={classes.textStyles2}
          style={{
            marginTop: 90,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div style={{ width: "100%", display: "flex", alignItems: "center" }}>
            <span
              onClick={() => handleFetchNext(1)}
              style={{
                cursor: "pointer",
                color: changeColor ? "red" : "navy",
              }}
            >
              {changeColor ? (
                <u onMouseOut={() => setChangeColor(false)}>Categories</u>
              ) : (
                <div onMouseOver={() => setChangeColor(true)}>Categories</div>
              )}
            </span>
            <NavigateNext style={{ fontSize: 12, margin: 5 }} />
            <span style={{ color: "red" }}>{catName}</span>
          </div>
          <hr color={"cyan"} width="100%" />
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <Button
              className={classes.textStyles2}
              style={{
                width: "90%",
                color: "#000",
                marginRight: 25,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={() => setDrawerItem("Consoles")}
            >
              <img
                alt={""}
                src={`${serverURL}/images/${
                  catName.includes("Sony") ? "G2.PNG" : "G1.PNG"
                }`}
                width="80"
                height="80"
              />
              <span>Consoles</span>
              <NavigateNext />
            </Button>
            <hr color={"aliceblue"} width="100%" />
            <Button
              className={classes.textStyles2}
              style={{
                width: "90%",
                color: "#000",
                marginRight: 25,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={() => setDrawerItem("Accessories")}
            >
              <img
                alt={""}
                src={`${serverURL}/images/${
                  catName.includes("Sony")
                    ? "Controller One.jpg"
                    : "nithodrivepro.webp"
                }`}
                width="80"
                height="80"
              />
              <span>Accessories</span>
              <NavigateNext />
            </Button>
            <hr color={"aliceblue"} width="100%" />
            <Button
              className={classes.textStyles2}
              style={{
                width: "90%",
                color: "#000",
                marginRight: 25,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={() => setDrawerItem("Games")}
            >
              <img
                alt={""}
                src={`${serverURL}/images/${
                  catName.includes("Sony") ? "ps31.jpg" : "ps35.jpg"
                }`}
                width="80"
                height="80"
              />
              <span>Games</span>
              <NavigateNext />
            </Button>
            <hr color={"aliceblue"} width="100%" />
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 90,
            width: "100%",
          }}
          className={classes.textStyles2}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
              }}
            >
              <span
                onClick={() => handleFetchNext(1)}
                style={{
                  cursor: "pointer",
                  color: changeColor ? "red" : "navy",
                }}
              >
                {changeColor ? (
                  <u onMouseOut={() => setChangeColor(false)}>Categories</u>
                ) : (
                  <div onMouseOver={() => setChangeColor(true)}>Categories</div>
                )}
              </span>
              <NavigateNext style={{ fontSize: 12, margin: 5 }} />
              <span
                onClick={() => handleFetchNext(2)}
                style={{
                  cursor: "pointer",
                  color: changeColor2 ? "red" : "navy",
                }}
              >
                {changeColor2 ? (
                  <u onMouseOut={() => setChangeColor2(false)}>{catName}</u>
                ) : (
                  <div onMouseOver={() => setChangeColor2(true)}>{catName}</div>
                )}
              </span>
              <NavigateNext style={{ fontSize: 12, margin: 5 }} />
              <span style={{ color: "red" }}>{product}</span>
            </div>
            <hr color={"cyan"} width="100%" />
          </div>
          {showCategoryData()}
        </div>
      )}
    </>
  );
}
