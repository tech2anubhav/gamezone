import React, { useEffect } from "react";

import useStyles from "../assets/css";
import Header from "../component/Header";

export default function NotFound(props) {
  const classes = useStyles();

  useEffect(function () {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ overflow: "hidden" }}>
      <Header mode={localStorage.getItem("mode") || "rent"} />
      <div className={classes.notFound}>
        <h1>:(</h1>
        <h2>Page not found ..!</h2>
      </div>
    </div>
  );
}
