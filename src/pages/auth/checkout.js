import { Grid } from "../../assets/elements";
import { HomeOutlined } from "../../assets/icons";
import { registrationLogo } from "../../assets/images";
import Cart from "../../component/basket/cart";
import Header from "../../component/Header";
import MyAddresses from "./myAccount/address";

export default function Checkout() {
  return (
    <>
      <Header mode={localStorage.getItem("mode")} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <img
            alt={""}
            src={registrationLogo}
            width={60}
            style={{ padding: 5 }}
          />
          <span style={{ fontWeight: "bold", fontSize: 20 }}>
            Order Summary
          </span>
        </div>
        <Grid container spacing={1}>
          <Grid item xs={12} sm={6}>
            <div
              style={{
                display: "flex",
                minWidth: 300,
                marginTop: 6,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    fontWeight: 400,
                    display: "flex",
                    alignItems: "center",
                    color: "#1289A7",
                    margin: 7,
                  }}
                >
                  <HomeOutlined /> My Addresses
                </div>
              </div>
            </div>
            <div style={{ borderTop: "1px solid rgb(96, 163, 188)" }}>
              <div style={{ margin: 10 }}>
                <MyAddresses size={10} />
              </div>
            </div>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Cart page={"checkout"} />
          </Grid>
        </Grid>
      </div>
    </>
  );
}
