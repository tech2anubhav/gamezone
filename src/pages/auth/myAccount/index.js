import React from "react";
import { Grid } from "../../../assets/elements";
import Card from "./Cards";
import { accountCards } from "../../../constant/defaultValues";
import AccountContainer from "./Layout";

export default function MyAccount(props) {
  const { phone } = props?.match?.params;

  const view = () => (
    <Grid container spacing={3}>
      {accountCards.map((card, index) => (
        <Card
          Key={index}
          heading={card.heading}
          description={card.description}
          image={card.image}
          path={`${card.path}${phone}`}
        />
      ))}
    </Grid>
  );

  return <AccountContainer child={view} path={props.match.path} />;
}
