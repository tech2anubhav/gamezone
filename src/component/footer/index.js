import useStyles from "../../assets/css";
import { Divider, Grid } from "../../assets/elements";
import {
  EmailIcon,
  Smartphone,
  FacebookIcon,
  YouTubeIcon,
  InstagramIcon,
  TwitterIcons,
} from "../../assets/icons";
import { iosStore, playStore } from "../../assets/images";
import FooterBlocks from "./constant";

export default function Footer() {
  const classes = useStyles();

  return (
    <div style={{ overflow: "hidden", marginTop: 20 }}>
      <Grid
        container
        style={{ display: "flex", background: "#1289A7", color: "#fff" }}
      >
        <FooterBlocks />
        <Divider className={classes.divider} orientation="vertical" />
        <Grid item xs className={classes.gridContentFooter}>
          <div className={classes.heading}>CONTACT US</div>
          <div className={classes.footerContact}>
            <div className={classes.footerContactIconText}>
              <div style={{ width: 25 }}>
                <Smartphone style={{ fontSize: "large" }} />
              </div>
              +91-XXXXXXXXXX
            </div>
            <div className={classes.footerContactIconText}>
              <div style={{ width: 25 }}>
                <EmailIcon style={{ fontSize: "large" }} />
              </div>
              gamez@numericinfosystem.in
            </div>
          </div>

          <div
            style={{
              display: "flex",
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
            <p style={{ fontSize: 14, letterSpacing: 0.3 }}>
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
                src={playStore}
                alt={"playStore"}
                style={{ marginRight: 20 }}
              />

              <img
                src={iosStore}
                className={classes.contentLink}
                alt={"iosStore"}
              />
            </Grid>
          </div>
        </Grid>
      </Grid>
      <div className={classes.footerCredits}>
        © 2021{" "}
        <span
          style={{ color: "#000" }}
          target="_blank"
          rel="noreferrer"
          href="http://www.numericinfosystems.in"
        >
          NUMERIC INFOSYSTEM{" "}
        </span>{" "}
        <span style={{ color: "#000" }}>Pvt. Ltd. </span>
        All Rights Reserved
      </div>
    </div>
  );
}
