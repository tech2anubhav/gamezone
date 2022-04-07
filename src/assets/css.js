import { alpha, makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  grow: {
    flexGrow: 1,
  },

  flexCenterSpace: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  root: {
    backgroundColor: theme.palette.background.paper,
    width: "100%",
  },

  gridContent: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 150,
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
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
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
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  inputRoot: {
    color: "inherit",
  },

  inputInput: {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)}px)`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },

  sectionDesktop: {
    display: "none",
    [theme.breakpoints.up("md")]: {
      display: "flex",
    },
  },

  sectionMobile: {
    display: "flex",
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
  },

  secAppbarDesktop: {
    background: "#1289A7",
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
    width: "100%",
    zIndex: 1,
    display: "flex",
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
    overflow: "hidden",
  },

  button: {
    color: "#FFF",
    width: 160,
  },

  paperStyles: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    width: 350,
    height: 200,
    margin: 10,
    borderTopLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  paper: {
    padding: theme.spacing(2),
    textAlign: "center",
    color: theme.palette.text.secondary,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  imageView: {
    width: 160,
    height: 133,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    margin: 2,
    cursor: "pointer",

    "&:hover": {
      transform: "scale(1.25)",
      transition: "all 0.5s ease 0s",
    },
  },

  textStyles: {
    fontSize: 22,
    color: "#636e72",
    fontWeight: 700,
    display: "flex",
    letterSpacing: 1,
    marginTop: 20,
    justifyContent: "center",
  },

  accountMenu: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },

  accountMenuHeading: {
    fontSize: 22,
    color: "#636e72",
    fontWeight: 700,
    letterSpacing: 1,
    "&:hover": {
      color: "#1289A7",
      cursor: "pointer",
    },
  },

  accountMenuHeadingActive: {
    fontSize: 22,
    color: "#1289A7",
    fontWeight: 700,
    letterSpacing: 1,
  },

  textStyles2: {
    color: "#151b39",
    display: "flex",
    fontSize: 15,
    fontFamily: 'Georgia,Times,"Times New Roman", serif',
    justifyContent: "center",
  },

  error: {
    color: "red",
    fontSize: 12,
  },

  root2: {
    flexGrow: 1,
    background: "#e63946",
    padding: 5,
  },

  userProfileImage: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  userProfileForm: {
    display: "block",
  },

  gridContent2: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
  },

  footerContact: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    fontSize: 14,
    color: "white",
    marginTop: 10,
  },

  footerCredits: {
    padding: "5px",
    fontSize: 13,
    background: "#1e6b7b",
    color: "#FFF",
    border: "5px solid #1e6b7b",
    textAlign: "center",
  },

  rootFooter: {
    flexGrow: 1,
  },

  gridContentFooter: {
    display: "flex",
    flexDirection: "column",
    margin: "20px !important",
    minHeight: 160,
    minWidth: 250,
    justifyContent: "space-between",
  },

  footerIconText: {
    display: "flex",
    alignItems: "center",
  },

  heading: {
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  divider: {
    background: "#fff",
    height: 300,
    margin: "20px 0 20px 0 !important",
  },

  footerContactIconText: {
    display: "flex",
    marginTop: 2,
    color: "#fff",
  },

  footerBlockContent: {
    marginTop: 10,
  },

  contentLink: {
    marginTop: 10,
    width: "max-content",
    "&:hover": {
      cursor: "pointer",
      transform: "scale(1.1)",
      transition: "all 0.2s ease 0s",
    },
  },

  activityHeading: {
    color: "#32aeb1",
    display: "flex",
    fontSize: 20,
    fontFamily: 'Georgia,Times,"Times New Roman", serif',
    justifyContent: "left",
  },

  textField: {
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
    maxWidth: 250,
  },

  paperstyle: {
    justifyContent: "flex-start",
    display: "flex",
    borderRadius: 10,
    flexDirection: "column",
    padding: 10,
    margin: 10,
    alignItems: "center",
  },

  imageview: {
    width: 160,
    height: 160,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    margin: 2,
    cursor: "pointer",

    "&:hover": {
      transform: "scale(1.25)",
      transition: "all 0.5s ease 0s",
    },
  },

  tsBtn: {
    background: "#FFF",
    fontSize: 14,
    margin: 5,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "2px solid rgb(96, 163, 188)",
    color: "#1289A7",
    borderRadius: 5,
    height: 30,
    width: 110,
    cursor: "pointer",
    "&:hover": {
      border: "2px solid rgb(96, 163, 188)",
      background: "rgb(96, 163, 188)",
      color: "#fff",
      fontWeight: 500,
    },
  },

  tsBtnActive: {
    background: "#1289A7",
    color: "#FFF",
    fontSize: 14,
    fontWeight: 500,
    margin: 5,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "2px solid #1289A7",
    borderRadius: 5,
    height: 30,
    width: 110,
    cursor: "pointer",
  },

  tsBtnDisabled: {
    margin: 5,
    display: "flex",
    fontSize: 14,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    height: 30,
    width: 110,
  },

  address: {
    color: "#1289A7 !important",
    fontWeight: 500,
  },

  editBtnHover: {
    border: "2px solid #1289A7",
    background: "#FFF",
    color: "#1289A7",
    fontWeight: "bold",
    borderRadius: 15,
    width: 80,
    height: 30,
    "&:hover": {
      color: "#FFF",
      background: "#1289A7",
    },
  },

  durationSelect: {
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: "150px !important",
    height: 30,
    padding: 10,
    color: "#FFF",
    margin: 10,
    fontSize: 14,
    borderRadius: 12,
  },

  payment_det_heading: {
    fontWeight: 400,
    color: "dimgrey",
  },

  payment_det_disc_heading: {
    fontWeight: 400,
    color: "green",
  },

  payment_det_total_heading: {
    fontWeight: 700,
    color: "dimgrey",
  },

  cartAmount: {
    fontWeight: 400,
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },

  payment_det_divider: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: 20,
    padding: 10,
    borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
  },

  payment_det: {
    display: "flex",
    flexDirection: "column",
    fontSize: 18,
    letterSpacing: 2,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  cartDrawer: {
    borderTop: "1px solid rgb(96, 163, 188)",
    height: "84%",
    display: "flex !important",
    flexDirection: "column",
    justifyContent: "space-between",
    overflow: "hidden scroll",
  },

  cartPage: {
    borderTop: "1px solid rgb(96, 163, 188)",
    height: "84%",
    display: "flex !important",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  cartItems: {
    marginTop: 10,
    display: "flex",
    borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
  },

  submit: {
    color: "#fff !important",
    fontSize: 12,
    fontWeight: "bold !important",
    backgroundImage: "linear-gradient(to left, #1289A7  50%, #60a3bc 50%)",
    backgroundPosition: "0%",
    backgroundSize: "200%",
    transition: "0.4s !important",
    "&:hover": {
      backgroundPosition: "100%",
    },
  },

  submitFull: {
    display: "flex !important",
    alignItems: "center",
    color: "#fff !important",
    fontSize: 12,
    fontWeight: "bold !important",
    width: "100% !important",
    height: 40,
    backgroundImage: "linear-gradient(to left, #1289A7  50%, #60a3bc 50%)",
    backgroundPosition: "0%",
    backgroundSize: "200%",
    transition: "0.4s !important",
    "&:hover": {
      backgroundPosition: "100%",
    },
  },

  countBtn: {
    color: "#FFF !important",
    background: "#1289A7 !important",
    fontWeight: "bold !important",
    width: "30px !important",
    height: "30px !important",
    cursor: "pointer",
    margin: 5,
  },

  productLoader: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "50vh",
  },

  sliderLoader: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: 200,
  },

  modeButtonActive: {
    cursor: "pointer !important",
    zIndex: 1,
    display: "flex !important",
    alignItems: "center !important",
    justifyContent: "center !important",
    borderRadius: "20px !important",
    background: "#1289A7 !important",
    minWidth: "50%",
    color: "#fff !important",
  },

  modeButton: {
    cursor: "pointer !important",
    zIndex: 1,
    display: "flex !important",
    alignItems: "center !important",
    justifyContent: "center !important",
    borderRadius: "20px !important",
    background: "#fff !important",
    width: "50% !important",
    color: "cyan !important",
  },

  imageInput: {
    display: "none",
  },

  inputWithError: {
    display: "flex",
    flexDirection: "column",
  },

  addressCont: {
    padding: 10,
    height: 150,
    border: "1px solid cyan",
    borderRadius: 5,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  closeIcon: {
    border: "outset",
    background: "#1289A7",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  },

  mobileDrawer: {
    display: "flex !important",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "calc(100% - 20px)",
    height: "100vh",
    position: "fixed !important",
    zIndex: 10,
    background: "#fff",
    top: 60,
    padding: 10,
    overflow: "hidden scroll",
  },

  mobileDrawerItems: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  },

  mobileDrawerItemButton: {
    width: "90%",
    cursor: "pointer",
    display: "flex !important",
    alignItems: "center",
    justifyContent: "space-between !important",
    backgroundImage: "linear-gradient(to left, #1289A7  50%, #fff 50%)",
    backgroundPosition: "0%",
    backgroundSize: "200%",
    transition: "0.4s !important",
    "&:hover": {
      color: "#fff",
      backgroundPosition: "100%",
    },
  },

  drawerOption: {
    color: "#636e72",
    "&:hover": {
      color: "#1289A7",
      cursor: "pointer",
    },
  },

  drawerOptionActive: {
    color: "#1289A7",
    cursor: "text",
  },

  drawerLinks: {
    marginLeft: 20,
    marginTop: 20,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    background: "#fff",
    width: "100%",
  },

  drawerLink: {
    marginBottom: 10,
    cursor: "pointer",
  },

  notFound: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "50vh !important",
    fontSize: 30,
    fontWeight: 800,
    color: "red",
  },
}));

export default useStyles;
