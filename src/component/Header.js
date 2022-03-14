import React, { useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Button from "@material-ui/core/Button";
import IconButton from "@material-ui/core/IconButton";
import Badge from "@material-ui/core/Badge";
import MenuItem from "@material-ui/core/MenuItem";
import Menu from "@material-ui/core/Menu";
import MenuIcon from "@material-ui/icons/Menu";
import SearchIcon from "@material-ui/icons/Search";
import MoreIcon from "@material-ui/icons/MoreVert";
import { getData, postData, serverURL } from "../config/index";
import { NavigateNext, ShoppingCart } from "@material-ui/icons";
import { useDispatch, useSelector } from "react-redux";
import CloseIcon from "@material-ui/icons/Close";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ShoppingBasketOutlined from "@material-ui/icons/ShoppingCart";
import Typography from "@material-ui/core/Typography";
import Fade from "@material-ui/core/Fade";
import Paper from "@material-ui/core/Paper";
import Popper from "@material-ui/core/Popper";
import clsx from "clsx";
import Drawer from "@material-ui/core/Drawer";
import Divider from "@material-ui/core/Divider";
import { Grid } from "@material-ui/core";
import Avatar from "@material-ui/core/Avatar";
import { getCategories } from "../redux/action/categoryAction";
import { getSubcategories } from "../redux/action/subcategoryAction";
import { getGames } from "../redux/action/gameAction";
import { getAccessories } from "../redux/action/accessoryAction";
import Cart from "./basket/cart";
import { cartActionType } from "../redux/constant/cartActionType";
import { toast } from "react-toastify";
import { useHistory } from "react-router";

const useStyle = makeStyles((theme) => ({
  grow: {
    flexGrow: 1,
  },
  menuButton: {
    marginRight: theme.spacing(2),
  },
  title: {
    display: "none",
    [theme.breakpoints.up("sm")]: {
      display: "block",
    },
  },
  search: {
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: "#FFF",
    "&:hover": {
      backgroundColor: "#FFF",
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      marginLeft: theme.spacing(3),
      width: "auto",
    },
  },
  searchIcon: {
    padding: theme.spacing(0, 2),
    color: "#10ac84",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f2f6",

    borderTopRightRadius: theme.shape.borderRadius,
    borderBottomRightRadius: theme.shape.borderRadius,
  },

  LocationIcon: {
    padding: theme.spacing(0, 2),
    color: "#747d8c",
    //position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f2f6",
    borderTopLeftRadius: theme.shape.borderRadius,
    borderBottomLeftRadius: theme.shape.borderRadius,
  },
  inputRoot: {
    color: "#000",
  },
  inputInput: {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)}px)`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "50ch",
    },
  },
  sectionDesktop: {
    display: "none",
    [theme.breakpoints.up("md")]: {
      display: "flex",
    },
  },
  secAppbarDesktop: {
    background: "#457b9d",
    overflow: "hidden",
    display: "none",
    [theme.breakpoints.up("md")]: {
      display: "flex",
    },
    borderTop: "5px solid #151b39",
    borderBottom: "5px solid #151b39",
  },
  secAppbarMobile: {
    background: "#151b39",
    position: "absolute",
    zIndex: 1,
    display: "flex",
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
    overflow: "hidden",
  },
  sectionMobile: {
    display: "flex",
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
  },
  textStyles: {
    fontSize: 18,
    color: "#151b39",
    fontWeight: "normal",
    display: "flex",
    letterSpacing: 3,
    padding: 10,
    fontFamily: 'Georgia,Times,"Times New Roman", serif',
    justifyContent: "center",
  },
  textStyles2: {
    color: "#151b39",
    display: "flex",
    fontSize: 15,
    fontFamily: 'Georgia,Times,"Times New Roman", serif',
    justifyContent: "center",
  },
}));

export default function Header(props) {
  const [anchorEl2, setAnchorEl2] = React.useState(null);

  const categories = useSelector((state) => state?.categories?.data);
  const consoles = useSelector((state) => state.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);
  const cartItems = useSelector((state) => state?.cart?.items);

  const history = useHistory();

  // const productID = props.match.params.productID;
  // const productType = props.match.params.productType;

  const open2 = Boolean(anchorEl2);

  const handleClick2 = (cid, cname) => (event) => {
    fetchAllSubCategoryByCategory(cid, cname).then((r) => 0);
    setAnchorEl2(event.currentTarget);
  };

  const handleClose2 = () => {
    setAnchorEl2(null);
  };

  const classes = useStyle();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);
  const [anchorMEl, setAnchorMEl] = React.useState(null);
  const [placement, setPlacement] = React.useState();
  const [listCategory, setListCategory] = useState([]);
  const [listGame, setListGame] = useState([]);
  const [listAccessory, setListAccessory] = useState([]);
  const [listSubCategory, setListSubCategory] = useState([]);
  const [listGameBC, setListGameBC] = useState([]);
  const [listAccessoryBC, setListAccessoryBC] = useState([]);
  const [listSubCategoryBC, setListSubCategoryBC] = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [fetchNext, setFetchNext] = useState(false);
  const [fetchNext2, setFetchNext2] = useState(false);
  const [catName, setCatName] = useState("");
  const [product, setProduct] = useState("");
  const [myOptions, setMyOptions] = useState([]);
  const [userData, setUserData] = useState([]);
  const [open, setOpen] = useState(false);
  const [changeColor, setChangeColor] = useState(false);
  const [changeColor2, setChangeColor2] = useState(false);
  const [mode, setMode] = useState(localStorage.getItem("mode") || "rent");

  const [state, setState] = useState({
    left: false,
    right: false,
    top: false,
    bottom: false,
  });

  let set = {
    dots: false,
    spacing: 4,
    responsive: [
      {
        breakpoint: 300,
        settings: {
          centerMode: true,
          display: "flex",
          width: 300,
          flexDirection: "column",
        },
      },
    ],
  };

  let dispatch = useDispatch();
  let keys = 0;

  /////////////////////Menu Design////////////////////////

  const fetchCategoryData = (cid, cname) => {
    setCatName(cname);
    fetchAllSubCategoryByCategory(cid).then((r) => 0);
    fetchAllAccessoriesByCategory(cid).then((r) => 0);
    fetchAllGamesByCategory(cid).then((r) => 0);
    setFetchNext(!fetchNext);
  };

  const fetchAllSubCategoryByCategory = async (cid) => {
    let body = { categoryid: cid };
    let result = await postData(
      "subcategory/displaysubcategorybycategoryid",
      body
    );
    setListSubCategoryBC(result);
  };

  const fetchAllAccessoriesByCategory = async (cid) => {
    let body = { categoryId: cid };
    let result = await postData("accessories/findaccessory", body);
    setListAccessoryBC(result);
  };

  const fetchAllGamesByCategory = async (cid) => {
    let body = { value: cid };
    let list = await postData("game/searchgamesbycategory", body);
    setListGameBC(list);
  };

  const handleClick = (newPlacement) => (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((prev) => placement !== newPlacement || !prev);
    setPlacement(newPlacement);
  };

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <div
      className={clsx(classes.list, {
        [classes.fullList]: anchor === "top" || anchor === "bottom",
      })}
      role="presentation"
      onClick={toggleDrawer(anchor, true)}
      onKeyDown={toggleDrawer(anchor, true)}
      style={{ overflowX: "hidden" }}
    >
      <Cart />
    </div>
  );

  const menuCategoryItems = () => {
    return consoles?.map((item, index) => {
      return (
        <Grid item xs={12} spacing={6} key={index}>
          <div>
            <MenuItem onClick={handleClose}>{item.subcategoryname}</MenuItem>
          </div>
        </Grid>
      );
    });
  };

  const handleClose = () => {
    setAnchorMEl(null);
  };

  const list1 = (anchor, item) => (
    <Grid
      xs={12}
      style={{ display: "block", justifyContent: "left", alignItems: "left" }}
    >
      <div
        className={clsx(classes.list, {
          [classes.fullList]: anchor === "top" || anchor === "bottom",
        })}
        role="presentation"
        onClick={toggleDrawer(anchor, true)}
        onKeyDown={toggleDrawer(anchor, true)}
      >
        <Grid
          item
          xs={12}
          fullWidth
          style={{
            display: "flex",
            justifyContent: "left",
            alignItems: "left",
            flexDirection: "column",
            marginTop: 25,
            padding: 5,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: "bold",
              letterSpacing: 1,
              padding: 3,
              display: "stretch",
              alignItems: "left",
            }}
          >
            <Popper
              open={open}
              anchorEl={anchorEl}
              placement={placement}
              transition
            >
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={350}>
                  <Paper>
                    <Typography className={classes.typography}>
                      <Button onClick={handleClick("right-start")}>
                        {menuCategoryItems()}
                      </Button>
                    </Typography>
                  </Paper>
                </Fade>
              )}
            </Popper>

            {menuCategory()}
            <Menu
              id="simple-menu"
              anchorEl={anchorMEl}
              keepMounted
              open={Boolean(anchorMEl)}
              onClose={handleClose}
              getContentAnchorEl={null}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              {menuCategoryItems()}
            </Menu>

            {/* {menuCategoryItems()} */}
          </div>
        </Grid>
      </div>
    </Grid>
  );

  const setDrawerItem = (product) => {
    setChangeColor(false);
    setChangeColor2(false);
    setProduct(product);
    setFetchNext2(true);
  };

  const showCategoryData = () => {
    let itemList =
      product === "Consoles"
        ? consoles
        : product === "Games"
        ? listGame
        : listAccessory;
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
        <div style={{ width: "100%" }}>
          <div
            style={{
              marginLeft: 20,
              width: "90%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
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

  const showSubCategory2 = () => {
    return consoles?.map((item, index) => {
      return (
        <div>
          <MenuItem>{item.subcategoryname}</MenuItem>
        </div>
      );
    });
  };

  useEffect(() => {
    checkMode();
    !categories && dispatch(getCategories());
    !consoles && dispatch(getSubcategories());
    !games && dispatch(getGames());
    !accessories && dispatch(getAccessories());
  }, []);

  const checkMode = () => {
    if (!localStorage.getItem("mode")) {
      turnRentOn();
    }
  };

  const menuCategory = () => {
    return categories?.map((item, index) => {
      return (
        <>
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
            onClick={() =>
              fetchCategoryData(item.categoryid, item.categoryname)
            }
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
          {!index ? <hr color={"aliceblue"} width="100%" /> : <></>}
        </>
      );
    });
  };

  const menuCategory2 = () => {
    return categories?.map((item, index) => {
      return (
        <div>
          <Button
            id="basic-button"
            aria-controls="basic-menu"
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            onClick={handleClick2(item.categoryid, item.categoryname)}
            style={{
              color: "#FFF",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              cursor: "pointer",
              fontWeight: 600,
              width: 210,
            }}
          >
            <Avatar src={`${serverURL}/images/${item.icon}`} />
            {item.categoryname}
          </Button>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl2}
            open={open2}
            onClick={handleClose2}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
            style={{ marginTop: 52 }}
          >
            {showSubCategory2()}
          </Menu>
        </div>
      );
    });
  };

  const turnRentOn = () => {
    if (
      !localStorage.getItem("mode") ||
      localStorage.getItem("mode") === "play"
    ) {
      localStorage.setItem("mode", "rent");
      setMode("rent");
    }
  };

  const turnPlayOn = () => {
    if (
      window.location.pathname.includes("/productview") &&
      !window.location.pathname.includes("/game")
    )
      toast.warn("select a game to play");
    else if (localStorage.getItem("mode") === "rent") {
      localStorage.setItem("mode", "play");
      setMode("play");
    }
  };

  const showSearchBar = () => {
    return (
      <Autocomplete
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        freeSolo
        autoComplete
        autoHighlight
        options={myOptions}
        id="myInput"
        renderInput={(params) => (
          <>
            <TextField
              {...params}
              onChange={searchBar}
              // onKeyPress={openProductPage}
              variant="filled"
              label="Search..."
              size="small"
            />
            <TextField
              style={{ width: 60, cursor: "pointer" }}
              // onClick={openProductPage}
              variant="filled"
              label={<SearchIcon style={{ fontSize: "x-large" }} />}
              size="small"
            />
          </>
        )}
      />
    );
  };

  const searchBar = () => {
    let input = document.getElementById("myInput").value.toUpperCase();
    let match = [];

    if (input.length === 0) {
      setMyOptions([]);
      return;
    }

    const largest = Math.max(
      listSubCategory.length,
      listAccessory.length,
      listGame.length
    );

    for (let i = 0, j = 0; i < largest; i++) {
      if (
        i < listSubCategory.length &&
        listSubCategory[i].subcategoryname.toUpperCase().includes(input)
      )
        match[j++] = listSubCategory[i].subcategoryname;
      else if (
        i < listAccessory.length &&
        listAccessory[i].accessoryname.toUpperCase().includes(input)
      )
        match[j++] = listAccessory[i].accessoryname;
      else if (
        i < listGame.length &&
        listGame[i].gamename.toUpperCase().includes(input)
      )
        match[j++] = listGame[i].gamename;
    }
    setMyOptions(match);
  };

  const openDrawer = () => {
    setDrawer(!drawer);
    props.sendData();
  };

  const playButton = (view) => {
    return (
      <Button
        className={
          view === "desktop" ? classes.sectionDesktop : classes.sectionMobile
        }
        style={{
          marginLeft: 30,
          background: "aliceblue",
          borderRadius: 20,
          minWidth: 150,
        }}
      >
        {mode === "rent" ? (
          <>
            <Button
              style={{
                cursor: "pointer",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 20,
                background: "rgb(69, 123, 157)",
                minWidth: "50%",
                color: "#FFF",
              }}
              onClick={turnRentOn}
            >
              <strong>RENT</strong>
            </Button>
            <Button
              style={{
                cursor: "pointer",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 20,
                background: "aliceblue",
                width: "50%",
                color: "cyan",
              }}
              onClick={turnPlayOn}
            >
              <strong>PLAY</strong>
            </Button>
          </>
        ) : (
          <>
            <Button
              style={{
                cursor: "pointer",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 20,
                background: "aliceblue",
                minWidth: "50%",
                color: "cyan",
              }}
              onClick={turnRentOn}
            >
              <strong>RENT</strong>
            </Button>
            <Button
              style={{
                cursor: "pointer",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 20,
                background: "rgb(69, 123, 157)",
                minWidth: "50%",
                color: "#FFF",
              }}
              onClick={turnPlayOn}
            >
              <strong>PLAY</strong>
            </Button>
          </>
        )}
      </Button>
    );
  };

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const getCurrentUrl = () => {
    return window.location.href.slice(window.location.href.lastIndexOf("/"));
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const menuId = "primary-search-account-menu";
  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      id={menuId}
      keepMounted
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      {!userData.mobileno ? (
        <MenuItem
          onClick={() =>
            props.history.push(
              { pathname: "/user_sign_in" },
              {
                page: getCurrentUrl(),
                item: props.item,
                listItem: props.listItem,
              }
            )
          }
        >
          Sign In
        </MenuItem>
      ) : (
        <>
          <MenuItem>My account</MenuItem>
          <MenuItem>Log Out</MenuItem>
        </>
      )}
    </Menu>
  );

  const mobileMenuId = "primary-search-account-menu-mobile";
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      <MenuItem onClick={toggleDrawer("right", true)}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          aria-label={"show" + keys.length + "new items"}
          color="inherit"
        >
          <Badge badgeContent={keys.length} color="secondary">
            <ShoppingCart />
          </Badge>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Cart</div>
        </div>
      </MenuItem>
      <MenuItem>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          color="inherit"
        >
          <Avatar
            style={{ background: "#000", width: 30, height: 30 }}
            src={`${serverURL}/images/${userData.picture}`}
          />
          <span style={{ fontSize: 14, fontWeight: 500 }}>
            {" "}
            {userData.firstname ? userData.firstname : "Login"}{" "}
          </span>
        </div>
      </MenuItem>
    </Menu>
  );

  const handleFetchNext = (value) => {
    if (value === 1) {
      setFetchNext(false);
      setFetchNext2(false);
    } else setFetchNext2(false);

    setChangeColor(false);
    setChangeColor2(false);
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column" }}
      className={classes.grow}
    >
      <AppBar
        position="fixed"
        style={{ background: "rgb(69, 123, 157)", boxShadow: "inherit" }}
      >
        <Toolbar>
          <div className={classes.sectionMobile}>
            <IconButton
              edge="start"
              className={classes.menuButton}
              color="inherit"
              aria-label="open drawer"
            >
              <MenuIcon style={{ marginLeft: 20 }} onClick={openDrawer} />
            </IconButton>
          </div>
          <div style={{ marginRight: 30, cursor: "pointer" }}>
            <h3 onClick={() => props.history.push({ pathname: "/home" })}>
              GameZone
            </h3>
          </div>
          {playButton("desktop")}
          <div
            style={{ width: "100%", justifyContent: "center" }}
            className={classes.sectionDesktop}
          >
            <div className={classes.search} style={{ width: "80%" }}>
              {showSearchBar()}
            </div>
          </div>
          <div className={classes.grow} />
          <div className={classes.sectionDesktop} style={{ width: "20%" }}>
            <div style={{ width: "100%", display: "flex" }}>
              <div
                style={{
                  width: "50%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <IconButton
                  onClick={toggleDrawer("right", true)}
                  color="inherit"
                >
                  <Badge badgeContent={cartItems.length} color="secondary">
                    <ShoppingBasketOutlined />
                  </Badge>
                </IconButton>
              </div>
              <div
                style={{
                  width: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                onClick={handleProfileMenuOpen}
                color="inherit"
              >
                <Avatar
                  style={{
                    color: "rgb(69, 123, 157)",
                    background: "#FFF",
                    cursor: "pointer",
                    width: 30,
                    height: 30,
                  }}
                  src={`${serverURL}/images/${userData.picture}`}
                />
                <span style={{ fontSize: 14, fontWeight: "bold" }}>
                  {" "}
                  {userData.firstname}{" "}
                </span>
              </div>
            </div>
          </div>
          <div className={classes.sectionMobile}>
            <IconButton
              aria-label="show more"
              aria-controls={mobileMenuId}
              aria-haspopup="true"
              onClick={handleMobileMenuOpen}
              color="inherit"
            >
              <MoreIcon />
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>
      <div
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginTop: 64,
          minHeight: 50,
          background: "rgb(69, 123, 157)",
        }}
        className={classes.sectionDesktop}
      >
        <div
          style={{
            width: "50%",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        >
          {menuCategory2()}
        </div>
      </div>

      <div className={classes.sectionMobile} style={{ marginBottom: 60 }} />

      {renderMobileMenu}
      {renderMenu}
      {!drawer ? (
        <></>
      ) : (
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
              {playButton("mobile")}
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
                  onClick={() => openDrawer()}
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
                      Signup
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
              <div
                style={{ width: "100%", display: "flex", alignItems: "center" }}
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
                    <div onMouseOver={() => setChangeColor(true)}>
                      Categories
                    </div>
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
                      <div onMouseOver={() => setChangeColor(true)}>
                        Categories
                      </div>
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
                      <div onMouseOver={() => setChangeColor2(true)}>
                        {catName}
                      </div>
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
      )}
      {!drawer ? (
        <div className={classes.sectionMobile} style={{ width: "100%" }}>
          {showSearchBar()}
        </div>
      ) : (
        <></>
      )}

      <div>
        <React.Fragment key={"right"}>
          <Drawer
            anchor={"right"}
            open={state["right"]}
            onClose={toggleDrawer("right", false)}
          >
            {list("right")}
          </Drawer>
        </React.Fragment>
      </div>
      <div>
        <React.Fragment key={"left"}>
          <Drawer
            anchor={"left"}
            open={state["left"]}
            onClose={toggleDrawer("left", false)}
          >
            {list1("left")}
          </Drawer>
        </React.Fragment>
      </div>
    </div>
  );
}
