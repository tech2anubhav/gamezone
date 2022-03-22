import IconButton from "@material-ui/core/IconButton";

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
