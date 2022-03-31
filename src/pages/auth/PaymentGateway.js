import { serverURL } from "../../config/index";
import { withStyles } from "@material-ui/core/styles";
const styles = (theme) => ({
  root: {
    width: "100%",
    marginTop: theme.spacing.unit * 3,
    overflowX: "auto",
  },
  table: {
    minWidth: 700,
  },
  icon: {
    margin: theme.spacing.unit,
    fontSize: 32,
  },
  margin: {
    marginRight: "80%",
    paddingLeft: "",
  },
  button: {
    margin: theme.spacing.unit,
  },

  rightIcon: {
    marginLeft: theme.spacing.unit,
  },
});

const PaymentGateway = (props) => {
  const { firstName, lastName, amount, phone, email } = props?.match?.params;

  const options = {
    key: "rzp_test_GQ6XaPC6gMPNwH",
    amount: amount * 100, //  = INR 1
    name: "Game Zone",
    description: "Gurugram,Haryana",
    image: `${serverURL}/images/logo.png`,

    handler: function (response) {
      alert(response.razorpay_payment_id);
    },
    prefill: {
      name: firstName + " " + lastName,
      contact: phone,
      email: email,
    },
    notes: {
      address: "some address",
    },
    theme: {
      color: "blue",
      hide_topbar: false,
    },
  };

  const openPayModal = () => {
    let rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  // useEffect(() => {
  //   const script = document.createElement("script");
  //   script.src = "https://checkout.razorpay.com/v1/checkout.js";
  //   script.async = true;
  //   document.body.appendChild(script);
  // }, []);

  return openPayModal();
};
export default withStyles(styles)(PaymentGateway);
