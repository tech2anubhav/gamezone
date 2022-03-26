import React from "react";
import useStyles from "../../../assets/css";
import Header from "../../../component/Header";
import Grid from "@material-ui/core/Grid";
import Card from "./Cards";
import { accountCards } from "../../../constant/defaultValues";

export default function MyAccount(props) {
  const classes = useStyles();
  const { child } = props;
  const { phone } = props?.match?.params;
  return (
    <div style={{ overflow: "hidden" }}>
      <Header mode={localStorage.getItem("mode")} />
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: "70%" }} className={classes.gridContent2}>
          <div
            style={{
              width: "100%",
              justifyContent: "flex-start",
              color: "#457b9d",
            }}
            className={classes.textStyles}
          >
            Your Account
          </div>
          <div
            style={{ width: "100%", marginTop: 20 }}
            className={classes.gridContent2}
          >
            <Grid container spacing={3}>
              {accountCards.map((card, index) => (
                <Card
                  key={index}
                  heading={card.heading}
                  description={card.description}
                  image={card.image}
                  path={`${card.path}${phone}`}
                />
              ))}
            </Grid>
          </div>
        </div>
      </div>
    </div>
  );
}
