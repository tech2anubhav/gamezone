import React, { useEffect, useState } from "react";
import Grid from "@material-ui/core/Grid";
import useStyles from "../../assets/css";
import Button from "@material-ui/core/Button";

export default function SlotSelector(props) {
  const classes = useStyles();
  const totalSlots = [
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
  const [item, setItem] = useState(props.product);
  const [timeSlot, setTimeSlot] = useState([]);
  const [value, setValue] = useState(props.value);

  const selectSlot = (id) => {
    if (document.getElementById(id).className === classes.tsBtn) {
      document.getElementById(id).className = classes.tsBtnActive;
      timeSlot.push(document.getElementById(id).innerText);

      props.selectSlot(document.getElementById(id).innerText, "push");
      let c = value + 1;
      setValue(c);
      props.onChange(c);
    } else {
      document.getElementById(id).className = classes.tsBtn;
      let index = timeSlot.indexOf(document.getElementById(id).innerText);
      if (index !== -1) {
        timeSlot.splice(index, 1);
      }
      props.selectSlot(document.getElementById(id).innerText, "pop");
      let c = value - 1;
      if (c >= 0) {
        setValue(c);
        props.onChange(c);
      }
    }
  };

  const setSlots = () =>
    totalSlots.map((slots, index) => (
      <Grid item xs key={index}>
        <button
          disabled={!item?.slotsavailable?.includes(slots)}
          id={index}
          onClick={() => selectSlot(index)}
          className={classes.tsBtn}
        >
          {slots}
        </button>
      </Grid>
    ));

  // useEffect(
  //   function () {
  //     setValue(props.value);
  //     setItem(props.props.product);
  //     setTimeSlot(
  //       props.rent === false
  //         ? localStorage.getItem("cart")
  //           ? Object.keys(JSON.parse(localStorage.getItem("cart"))).length
  //             ? Object.keys(JSON.parse(localStorage.getItem("cart"))).includes(
  //                 item.gamename.concat(" - to play")
  //               )
  //               ? JSON.parse(
  //                   JSON.parse(localStorage.getItem("cart"))[
  //                     item.gamename.concat(" - to play")
  //                   ].slotsSelected
  //                 )
  //               : []
  //             : []
  //           : []
  //         : []
  //     );
  //   },
  //   // eslint-disable-next-line
  //   [props.value, props.product]
  // );

  return (
    <div>
      <Grid container spacing={0}>
        {setSlots()}
      </Grid>

      <div
        style={{
          alignItems: "center",
          display: "flex",
        }}
      >
        {timeSlot.length ? (
          <Button
            variant="contained"
            style={{
              background: "#1e6b7b",
              color: "#FFF",
              fontSize: 12,
              width: 180,
            }}
          >
            SHOW CART
          </Button>
        ) : (
          <p style={{ color: "darkcyan" }}>
            "Select from available slots to reserve your seat."
          </p>
        )}
      </div>
    </div>
  );
}
