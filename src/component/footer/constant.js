import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import useStyles from "../../assets/css";
import { Grid } from "../../assets/elements";
import {
  ArrowForwardIosIcon,
  LocalShipping,
  SportsEsports,
  VideogameAsset,
} from "../../assets/icons";

export default function FooterBlocks() {
  const classes = useStyles();
  const history = useHistory();
  const categories = useSelector((state) => state?.categories?.data);
  const serviceLinks = [
    { text: "Terms & Conditions", path: "/terms_&_conditions" },
    { text: "FAQ", path: "/faq" },
  ];
  const visitLinks = [
    { text: "Home", path: "/" },
    { text: "Blog", path: "/blog" },
    { text: "Offers", path: "/offers" },
  ];

  const footerBlocksFixer = [
    {
      heading: "Most Popular Categories",
      links: categories?.map((item) => ({
        text: item.categoryname,
        path: `/product_list/${item.categoryname}/${item.categoryid}`,
      })),

      static: {
        icon: <VideogameAsset />,
        text: "2500+ GAMES",
      },
    },
    {
      heading: "Customer Services",
      links: serviceLinks?.map((item) => ({
        text: item.text,
        path: item.path,
      })),
      static: {
        icon: <LocalShipping />,
        text: "FREE SHIPPING",
      },
    },
    {
      heading: "Visit",
      links: visitLinks?.map((item) => ({
        text: item.text,
        path: item.path,
      })),
      static: {
        icon: <SportsEsports />,
        text: "GENUINE PRODUCTS",
      },
    },
  ];

  return footerBlocksFixer?.map((item, index) => (
    <Grid item xs className={classes.gridContentFooter} key={index}>
      <div>
        <div className={classes.heading}>{item.heading}</div>

        <div className={classes.footerBlockContent}>
          {item.links?.map((link, index) => (
            <div
              className={classes.contentLink}
              onClick={() => history.push(link.path)}
              key={index}
            >
              <ArrowForwardIosIcon style={{ fontSize: 12, width: 20 }} />
              {link.text}
            </div>
          ))}
        </div>
      </div>

      <div className={classes.footerIconText}>
        <div style={{ width: 30 }}>{item.static.icon}</div>
        {item.static.text}
      </div>
    </Grid>
  ));
}
