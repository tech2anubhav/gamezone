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
  const [productType, setProductType] = useState("");
  const [drawerItems, setDrawerItems] = useState([]);
  const [ind, setInd] = useState(0);

  const drawerOptions = [
    ["Popular Categories"],
    ["Popular Categories", category.name],
    ["Popular Categories", category.name, productType],
  ];

  const productTypes = [
    {
      type: "Consoles",
      picture: category.name.includes("Sony") ? "G2.PNG" : "G1.PNG",
    },
    {
      type: "Games",
      picture: category.name.includes("Sony") ? "ps31.jpg" : "ps35.jpg",
    },
    {
      type: "Accessories",
      picture: category.name.includes("Sony")
        ? "Controller One.jpg"
        : "nithodrivepro.webp",
    },
  ];

  useEffect(() => {
    if (ind === 0 && categories) setDrawerItems(categories);
    else if (ind === 1) setDrawerItems(productTypes);
  }, [ind, categories]); // eslint-disable-line

  const handleSetCategory = (cId, cName) => {
    setCategory({ _id: cId, name: cName });
    setInd(1);
  };

  const handleSetDrawerItems = (productType) => {
    if (productType === "Consoles")
      setDrawerItems(
        consoles.filter((item) => item.categoryid === category._id)
      );
    else if (productType === "Games")
      setDrawerItems(games.filter((item) => item.categoryid === category._id));
    else
      setDrawerItems(
        accessories.filter((item) => item.categoryid === category._id)
      );
    setInd(2);
    setProductType(productType);
  };

  const renderDrawerItems = () =>
    drawerItems?.map((item, index) => (
      <div className={classes.mobileDrawerItems} key={index}>
        <Button
          className={classes.mobileDrawerItemButton}
          onClick={() => {
            if (!ind) {
              handleSetCategory(item.categoryid, item.categoryname);
            } else if (ind === 1) {
              handleSetDrawerItems(item.type);
            } else if (ind === 2) {
              changeItem(item, history);
              setDrawer(!drawer);
            }
          }}
        >
          <img
            alt={!ind ? item.categoryname : ind === 1 ? item.type : ""}
            src={`${serverURL}/images/${!ind ? item.icon : item.picture}`}
            width="80"
            height="80"
          />
          <span>
            {ind === 0
              ? item.categoryname
              : ind === 1
              ? item.type
              : item.subcategoryname || item.gamename || item.accessoryname}
          </span>
          <NavigateNext />
        </Button>
        {index !== drawerItems.length - 1 ? (
          <hr color={"aliceblue"} width="100%" />
        ) : null}
      </div>
    ));

  return drawer ? (
    <div className={classes.mobileDrawer}>
      <div>
        <div className={classes.flexCenterSpace}>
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
              <div key={index}>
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
                  <NavigateNext
                    style={{ fontSize: 12, margin: "0 5px 0 5px" }}
                  />
                )}
              </div>
            ))}
        </div>
        <hr color="#1289A7" width="100%" />
        {renderDrawerItems()}
      </div>
      <div>
        <div className={classes.drawerLinks}>
          <span className={classes.drawerLink}>Order Tracker</span>
          <span className={classes.drawerLink}>Help & Customer Service</span>
          <span className={classes.drawerLink}>Returns</span>
          {!Object.keys(userData).length ? (
            <span className={classes.drawerLink}>SignIn</span>
          ) : (
            <span className={classes.drawerLink}>My Account</span>
          )}
        </div>
      </div>
    </div>
  ) : null;
}
