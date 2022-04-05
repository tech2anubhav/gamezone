import { Grid } from "../../../assets/elements";
import { useHistory } from "react-router-dom";
import useStyles from "../../../assets/css";

export default function Card(props) {
  const classes = useStyles();
  const history = useHistory();
  const { heading, image, description, Key, path } = props;

  return (
    <Grid item xs key={Key}>
      <div
        style={{
          display: "flex",
          height: 100,
          maxwidth: 300,
          minWidth: 250,
          border: "1px solid cyan",
          borderRadius: 10,
          cursor: "pointer",
        }}
        onClick={() => path.includes("/") && history.push(path)}
      >
        <div
          style={{
            width: 60,
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <img
            alt={"orders"}
            src={image}
            style={{ maxWidth: 70, maxHeight: 70 }}
          />
        </div>
        <div
          style={{
            margin: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "flex-start",
          }}
        >
          <span style={{ fontSize: 18 }}>{heading}</span>
          <span
            className={classes.textStyles2}
            style={{ color: "dimgrey", marginTop: 5 }}
          >
            {description}
          </span>
        </div>
      </div>
    </Grid>
  );
}
