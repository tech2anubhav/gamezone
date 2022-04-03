import useStyles from "../../../assets/css";
import Header from "../../../component/Header";
import { accountCards } from "../../../constant/defaultValues";
import { NavigateNext } from "../../../assets/icons";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";

export default function AccountContainer(props) {
  const classes = useStyles();
  const history = useHistory();

  const { phone } = useSelector((state) => state?.auth?.user);
  const { child, path } = props;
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
        <div style={{ width: "80%" }} className={classes.gridContent2}>
          <div className={classes.accountMenu}>
            <div
              className={
                path === "/my_account/:phone"
                  ? classes.accountMenuHeadingActive
                  : classes.accountMenuHeading
              }
              onClick={() => history.push(`/my_account/${phone}`)}
            >
              My Account
            </div>
            {accountCards
              .filter((card) => path === `${card.path}:phone`)
              .map((card, index) => (
                <div
                  style={{ display: "flex", alignItems: "flex-end" }}
                  key={index}
                >
                  <NavigateNext style={{ color: "#1289A7" }} />
                  <div
                    key={index}
                    className={classes.accountMenuHeadingActive}
                    onClick={() => history.push(`${path}:${phone}`)}
                  >
                    {card.heading}
                  </div>
                </div>
              ))}
          </div>
          <div
            style={{ width: "100%", marginTop: 20, minHeight: "50vh" }}
            className={classes.gridContent2}
          >
            {child()}
          </div>
        </div>
      </div>
    </div>
  );
}
