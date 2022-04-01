import React from "react";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import useStyles from "../assets/css";
import Grid from "@material-ui/core/Grid";
import Divider from "@material-ui/core/Divider";
import {
  ArrowForwardIosIcon,
  EmailIcon,
  Smartphone,
  LocalShipping,
  SportsEsports,
  VideogameAsset,
  FacebookIcon,
  YouTubeIcon,
  InstagramIcon,
  TwitterIcons,
} from "../assets/icons";

export default function Footer() {
  const classes = useStyles();
  const history = useHistory();
  const categories = useSelector((state) => state?.categories?.data);

  const showCategory = () => {
    return categories?.map((item, index) => {
      return (
        <div
          key={index}
          className={classes.contentLink}
          onClick={() =>
            history?.push(
              `/product_list/${item.categoryname}/${item.categoryid}`
            )
          }
        >
          <ArrowForwardIosIcon style={{ fontSize: 12 }} />
          {item.categoryname}
        </div>
      );
    });
  };

  return (
    <div style={{ overflow: "hidden", marginTop: 20 }}>
      <Grid container style={{ background: "#457b9d" }}>
        <Grid item xs className={classes.gridContentFooter}>
          <div>
            <div className={classes.heading}>MOST POPULAR CATEGORIES</div>
            <div>{showCategory()}</div>
          </div>

          <div className={classes.footerIconText}>
            <VideogameAsset fontSize={"large"} style={{ marginRight: 8 }} />
            2500+ GAMES
          </div>
        </Grid>

        <Grid item xs className={classes.gridContentFooter}>
          <div>
            <div className={classes.heading}>CUSTOMER SERVICES</div>

            <div>
              <div className={classes.contentLink}>
                <ArrowForwardIosIcon style={{ fontSize: 12 }} />
                Terms & Condition
              </div>
              <div className={classes.contentLink}>
                <ArrowForwardIosIcon style={{ fontSize: 12 }} />
                FAQ
              </div>
            </div>
          </div>

          <div className={classes.footerIconText}>
            <LocalShipping fontSize={"large"} style={{ marginRight: 8 }} />
            FREE SHIPPING
          </div>
        </Grid>

        <Grid item xs className={classes.gridContentFooter}>
          <div>
            <div className={classes.heading}>VISIT</div>

            <div>
              <div
                onClick={() => history.push("/")}
                className={classes.contentLink}
              >
                <ArrowForwardIosIcon style={{ fontSize: 12 }} />
                Home
              </div>
              <div className={classes.contentLink}>
                <ArrowForwardIosIcon style={{ fontSize: 12 }} />
                Blog
              </div>
              <div className={classes.contentLink}>
                <ArrowForwardIosIcon style={{ fontSize: 12 }} />
                Offers
              </div>
            </div>
          </div>

          <div className={classes.footerIconText}>
            <SportsEsports fontSize={"large"} style={{ marginRight: 8 }} />
            GENUINE PRODUCTS
          </div>
        </Grid>
        <Divider className={classes.divider} />
        <Grid item xs className={classes.gridContentFooter}>
          <div className={classes.heading}>CONTACT US</div>
          <div className={classes.footerContact}>
            <div className={classes.footerContactIconText}>
              <Smartphone style={{ fontSize: 14, marginRight: 2 }} />
              Phone : +91-XXXXXXXXXX
            </div>
            <div className={classes.footerContactIconText}>
              <EmailIcon style={{ fontSize: 14, marginRight: 2 }} />
              Email : gamez@numericinfosystem.in
            </div>
          </div>

          <div
            style={{
              display: "flex",
              color: "#FFF",
              justifyContent: "space-between",
              marginTop: 5,
            }}
          >
            <FacebookIcon
              style={{ fontSize: "xx-large" }}
              className={classes.contentLink}
            />
            <YouTubeIcon
              style={{ fontSize: "xx-large" }}
              className={classes.contentLink}
            />
            <TwitterIcons
              style={{ fontSize: "xx-large" }}
              className={classes.contentLink}
            />
            <InstagramIcon
              style={{ fontSize: "xx-large" }}
              className={classes.contentLink}
            />
          </div>

          <div>
            <p style={{ color: "#FFF", fontSize: 14, letterSpacing: 0.3 }}>
              GameZone is your destination for new and used video games. Rent
              video games online for your favorite systems including PS4, Xbox
              One, Switch, PS3, Xbox 360, Wii U, 3DS, and more.
            </p>
          </div>
          <div style={{ textAlign: "left" }}>
            <span className={classes.heading}>DOWNLOAD APP</span>
            <Grid
              item
              xs={12}
              style={{
                display: "flex",
              }}
            >
              <img
                className={classes.contentLink}
                src={`/play_store.png`}
                alt={""}
                style={{ marginRight: 20 }}
              />

              <img
                src={`/ios_store.png`}
                className={classes.contentLink}
                alt={""}
              />
            </Grid>
          </div>
        </Grid>
      </Grid>
      <div className={classes.footerCredits}>
        © 2021{" "}
        <a
          style={{ color: "#000" }}
          target="_blank"
          rel="noreferrer"
          href="http://www.numericinfosystems.in"
        >
          NUMERIC INFOSYSTEM{" "}
        </a>{" "}
        <span style={{ color: "#000" }}>Pvt. Ltd. </span>
        All Rights Reserved
      </div>
    </div>
  );
}
