import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useHistory } from "react-router";
import { serverURL } from "../config";
import ModeButton from "./Mode";
import { changeItem } from "./Common";
import useStyles from "../assets/css";
import { CloseIcon, NavigateNext } from "../assets/icons";
import { Button } from "../assets/elements";

export default function MobileDrawer(props) {
  const classes = useStyles();
  const history = useHistory();
  const { drawer, mode, setDrawer } = props;

  const categories = useSelector((state) => state?.categories?.data);
  const userData = [];
  const consoles = useSelector((state) => state.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);

  const [category, setCategory] = useState({ _id: "", name: "" });
  const [products, setProducts] = useState([]);
  const [productType, setProductType] = useState("");
  const [drawerItems, setDrawerItems] = useState([]);
  const [ind, setInd] = useState(0);

  const productTypes = [
    {
      type: "Consoles",
      icon: category.name.includes("Sony") ? "G2.PNG" : "G1.PNG",
    },
    {
      type: "Games",
      icon: category.name.includes("Sony") ? "ps31.jpg" : "ps35.jpg",
    },
    {
      type: "Accessories",
      icon: category.name.includes("Sony")
        ? "Controller One.jpg"
        : "nithodrivepro.webp",
    },
  ];

  useEffect(() => {
    if (ind === 0 && categories) {
      setDrawerItems(categories);
    } else if (ind === 1) {
      setDrawerItems(productTypes);
    } else if (ind === 2) {
      setDrawerItems(products);
    } else setDrawerItems([]);
  }, [ind, categories]);

  const fetchCategoryData = (cId, cName) => {
    setCategory({ _id: cId, name: cName });
    setInd(1);
  };

  const setDrawerItem = (product) => {
    if (product === "Consoles")
      setDrawerItems(
        consoles.filter((item) => item.categoryid === category._id)
      );
    else if (product === "Games")
      setDrawerItems(games.filter((item) => item.categoryid === category._id));
    else
      setDrawerItems(
        accessories.filter((item) => item.categoryid === category._id)
      );

    setProductType(product);
    setInd(2);
  };

  const showCategories = () =>
    drawerItems?.map((item, index) => (
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
        key={index}
      >
        <Button
          className={classes.textStyles2}
          style={{
            width: "90%",
            color: "#000",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
          onClick={() => {
            if (!ind) {
              fetchCategoryData(item.categoryid, item.categoryname);
            } else if (ind === 1) {
              setDrawerItem(item.type);
            } else if (ind === 2) {
              fetchCategoryData(item.categoryid, item.categoryname);
            }
          }}
        >
          <img
            alt={!ind ? item.categoryname : ind === 1 ? item.type : ""}
            src={`${serverURL}/images/${item.icon}`}
            width="80"
            height="80"
          />
          <span>
            {ind === 0 ? item.categoryname : ind === 1 ? item.type : ""}
          </span>
          <NavigateNext />
        </Button>
        {!index ? <hr color={"aliceblue"} width="100%" /> : null}
      </div>
    ));

  const showProductTypes = () => (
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
            category.name.includes("Sony") ? "G2.PNG" : "G1.PNG"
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
            category.name.includes("Sony")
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
            category.name.includes("Sony") ? "ps31.jpg" : "ps35.jpg"
          }`}
          width="80"
          height="80"
        />
        <span>Games</span>
        <NavigateNext />
      </Button>
      <hr color={"aliceblue"} width="100%" />
    </div>
  );

  const showProducts = () =>
    products.map((item, index) => (
      <div style={{ width: "100%" }} key={index}>
        <div
          style={{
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
          <span>
            {productType === "Consoles"
              ? item.subcategoryname
              : productType === "Games"
              ? item.gamename
              : item.accessoryname}
          </span>

          <img
            src={`${serverURL}/images/${item.picture}`}
            width="100px"
            height="100px"
            alt={""}
          />
        </div>
        <hr color={"aliceblue"} />
      </div>
    ));

  const drawerOptions = [
    ["Popular Categories"],
    ["Popular Categories", category.name],
    ["Popular Categories", category.name, productType],
  ];

  return drawer ? (
    <div className={classes.mobileDrawer}>
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ModeButton view="mobile" mode={mode} product={props.product} />
        <div className={classes.closeIcon} onClick={() => setDrawer(!drawer)}>
          <CloseIcon />
        </div>
      </div>
      <div
        className={classes.textStyles2}
        style={{
          justifyContent: "flex-start",
          marginTop: 20,
        }}
      >
        {drawerOptions &&
          drawerOptions[ind].map((option, index) => (
            <div
              style={{
                display: "flex",
                cursor: "pointer",
                alignItems: "center",
                fontSize: 12,
              }}
              key={index}
            >
              <span
                className={
                  index === ind
                    ? classes.drawerOptionActive
                    : classes.drawerOption
                }
                onClick={() => setInd(index)}
              >
                {option}
              </span>
              {ind > 0 && index < drawerOptions[ind].length - 1 && (
                <NavigateNext style={{ fontSize: 12, margin: "0 5px 0 5px" }} />
              )}
            </div>
          ))}
      </div>
      <hr color="#1289A7" width="100%" />
      {showCategories()}
      <div style={{ width: "100%" }}>
        <div
          style={{
            marginLeft: 20,
            marginTop: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            background: "#fff",
            width: "100%",
          }}
        >
          <a href={() => false} style={{ marginBottom: 10, cursor: "pointer" }}>
            Order Tracker
          </a>
          <a href={() => false} style={{ marginBottom: 10, cursor: "pointer" }}>
            Help & Customer Service
          </a>
          <a href={() => false} style={{ marginBottom: 10, cursor: "pointer" }}>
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
  ) : null;
}
