import React, { useEffect, useState, Fragment } from "react";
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
import { serverURL } from "../config/index";
import { ShoppingCart } from "@material-ui/icons";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ShoppingBasketOutlined from "@material-ui/icons/ShoppingCart";
import clsx from "clsx";
import Drawer from "@material-ui/core/Drawer";
import Avatar from "@material-ui/core/Avatar";
import { getCategories } from "../redux/action/categoryAction";
import { getSubcategories } from "../redux/action/subcategoryAction";
import { getGames } from "../redux/action/gameAction";
import { getAccessories } from "../redux/action/accessoryAction";
import Cart from "./basket/cart";
import { useHistory } from "react-router-dom";
import ModeButton from "./Mode";
import MobileDrawer from "./MobileDrawer";
import { changeItem } from "./Common";
import { handleUserLogout } from "../redux/action/authAction";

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
  const [anchorEl2, setAnchorEl2] = useState(null);

  const categories = useSelector((state) => state?.categories?.data);
  const { user } = useSelector((state) => state?.auth);
  const consoles = useSelector((state) => state.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);
  const cartItems = useSelector((state) => state?.cart?.items);

  const open2 = Boolean(anchorEl2);

  const handleClick2 = (cid) => {
    fetchAllItemsInCategory(cid);
  };

  const history = useHistory();

  const handleClose2 = () => {
    setAnchorEl2(null);
  };

  const classes = useStyle();

  const [allItemsInCategory, setAllItemsInCategory] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);
  const [drawer, setDrawer] = useState(false);
  const [myOptions, setMyOptions] = useState([]);

  const [state, setState] = useState({
    left: false,
    right: false,
    top: false,
    bottom: false,
  });

  let dispatch = useDispatch();

  /////////////////////Menu Design////////////////////////

  const fetchAllItemsInCategory = async (cid) => {
    let allItems = [];
    allItems.push(...consoles.filter((item) => item.categoryid === cid));
    allItems.push(...games.filter((item) => item.categoryid === cid));
    allItems.push(...accessories.filter((item) => item.categoryid === cid));
    setAllItemsInCategory(allItems);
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

  useEffect(() => {
    !categories && dispatch(getCategories());
    !consoles && dispatch(getSubcategories());
    !games && dispatch(getGames());
    !accessories && dispatch(getAccessories());
    !localStorage.getItem("mode") &&
      localStorage.setItem("mode", props.mode ? props.mode : "rent");
  }, []); // eslint-disable-line

  const menuCategory2 = () => {
    return categories?.map((item, index) => {
      return (
        <div key={index}>
          <Button
            id="basic-button"
            aria-controls="basic-menu"
            aria-haspopup="true"
            onClick={(e) => {
              setAnchorEl2(e.currentTarget);
              handleClick2(item.categoryid);
            }}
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
            {allItemsInCategory?.map((item, index) => (
              <MenuItem key={index} onClick={() => changeItem(item, history)}>
                {item.subcategoryname}
                {item.gamename}
                {item.accessoryname}
              </MenuItem>
            ))}
          </Menu>
        </div>
      );
    });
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
        // id="myInput"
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

    const largest = Math.max(consoles.length, accessories.length, games.length);

    for (let i = 0, j = 0; i < largest; i++) {
      if (
        i < consoles.length &&
        consoles[i].subcategoryname.toUpperCase().includes(input)
      )
        match[j++] = consoles[i].subcategoryname;
      else if (
        i < accessories.length &&
        accessories[i].accessoryname.toUpperCase().includes(input)
      )
        match[j++] = accessories[i].accessoryname;
      else if (
        i < games.length &&
        games[i].gamename.toUpperCase().includes(input)
      )
        match[j++] = games[i].gamename;
    }
    setMyOptions(match);
  };

  const openDrawer = () => {
    setDrawer(!drawer);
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
      {!user?.phone ? (
        <MenuItem onClick={() => history.push("/sign_in")}>Sign In</MenuItem>
      ) : (
        <>
          <MenuItem onClick={() => history.push(`/my_account/${user?.phone}`)}>
            My account
          </MenuItem>
          <MenuItem onClick={handleUserLogout}>Log Out</MenuItem>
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
          aria-label={"show" + cartItems?.length + "new items"}
          color="inherit"
        >
          <Badge badgeContent={cartItems?.length} color="secondary">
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
          onClick={handleProfileMenuOpen}
          color="inherit"
        >
          <Avatar
            style={{ background: "#000", width: 30, height: 30 }}
            src={user?.picture ? `${serverURL}/images/${user?.picture}` : ""}
          />
          <span style={{ fontSize: 14, fontWeight: 500 }}>
            {" "}
            {user?.firstName ? user?.firstName : "Login"}{" "}
          </span>
        </div>
      </MenuItem>
    </Menu>
  );

  return (
    <div
      style={{ display: "flex", flexDirection: "column" }}
      className={classes.grow}
    >
      <AppBar
        position="fixed"
        style={{ background: "#457b9d", boxShadow: "inherit" }}
      >
        <Toolbar>
          <div className={classes.sectionMobile}>
            <IconButton
              edge="start"
              className={classes.menuButton}
              color="inherit"
              aria-label="open drawer"
              onClick={openDrawer}
            >
              <MenuIcon style={{ marginLeft: 20 }} />
            </IconButton>
          </div>
          <div style={{ marginRight: 30, cursor: "pointer" }}>
            <h3 onClick={() => history.push({ pathname: "/" })}>GameZone</h3>
          </div>
          <ModeButton
            view="desktop"
            mode={props.mode}
            product={props.product}
          />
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
                  <Badge badgeContent={cartItems?.length} color="secondary">
                    <ShoppingBasketOutlined />
                  </Badge>
                </IconButton>
              </div>
              <div
                style={{
                  width: "50%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                onClick={handleProfileMenuOpen}
                color="inherit"
              >
                <Avatar
                  style={{
                    color: "#457b9d",
                    background: "#FFF",
                    cursor: "pointer",
                    width: 30,
                    height: 30,
                  }}
                  src={
                    user?.picture ? `${serverURL}/images/${user?.picture}` : ""
                  }
                />
                <span style={{ fontSize: 14, fontWeight: "bold" }}>
                  {" "}
                  {user?.firstName}{" "}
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
          background: "#457b9d",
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

      <div className={classes.sectionMobile} style={{ width: "100%" }}>
        {showSearchBar()}
      </div>

      <MobileDrawer
        mode={props.mode}
        drawer={drawer}
        setDrawer={setDrawer}
        product={props.product}
      />

      <div>
        <Fragment key={"right"}>
          <Drawer
            anchor={"right"}
            open={state["right"]}
            onClose={toggleDrawer("right", false)}
          >
            {list("right")}
          </Drawer>
        </Fragment>
      </div>
    </div>
  );
}
