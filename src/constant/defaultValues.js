import { IconButton } from "../assets/elements";
import { gPoint, orders, premium } from "../assets/images";

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <IconButton
      className={className}
      style={{
        ...style,
        position: "absolute",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1,
        width: 30,
        height: 30,
        marginLeft: 15,
        background: "#457b9d",
      }}
      onClick={onClick}
    />
  );
};

const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <IconButton
      className={className}
      style={{
        ...style,
        position: "absolute",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1,
        width: 30,
        height: 30,
        marginRight: 15,
        background: "#457b9d",
      }}
      onClick={onClick}
    />
  );
};

export const sliderSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: false,
  autoplaySpeed: 2000,
  nextArrow: <SampleNextArrow />,
  prevArrow: <SamplePrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

export const totalSlots = [
  "10AM - 11AM",
  "11AM - 12PM",
  "12PM - 01PM",
  "01PM - 02PM",
  "02PM - 03PM",
  "03PM - 04PM",
  "04PM - 05PM",
  "05PM - 06PM",
  "06PM - 07PM",
  "07PM - 08PM",
];

export const addressFields = {
  addressOne: "",
  addressTwo: "",
  state: "",
  city: "",
  zipcode: "",
};

export const accountCards = [
  {
    heading: "My Orders",
    description: "Track, return, or buy things again",
    image: orders,
  },
  {
    heading: "Login & Security",
    description: "Edit login, name, and mobile number",
    image:
      "https://images-na.ssl-images-amazon.com/images/G/31/x-locale/cs/ya/images/sign-in-lock._CB485931504_.png",
    path: "/my_account/my_profile/",
  },
  {
    heading: "Premium",
    description: "View benefits and payment settings",
    image: premium,
  },
  {
    heading: "My Addresses",
    description: "Track, return, or buy things again",
    image:
      "https://images-na.ssl-images-amazon.com/images/G/31/x-locale/cs/ya/images/address-map-pin._CB485934183_.png",
    path: "/my_account/my_addresses/",
  },
  {
    heading: "Payment options",
    description: "Edit or add payment methods",
    image:
      "https://images-na.ssl-images-amazon.com/images/G/31/x-locale/cs/ya/images/Payments._CB485926359_.png",
  },
  {
    heading: "G - points",
    description: "Earn & use gaming points for new purchases",
    image: gPoint,
  },
];
