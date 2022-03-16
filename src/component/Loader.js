import React from "react";
import { css } from "@emotion/react";
import ScaleLoader from "react-spinners/ScaleLoader";

const Loader = ({ height, width, color }) => {
  //--loader css--
  const override = css`
    display: flex !important;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    border-color: red;
  `;
  return (
    <>
      <ScaleLoader
        color={color ? color : "rgb(69, 123, 157)"}
        loading={true}
        css={override}
        height={height ? height : 10}
        width={width ? width : 5}
      />
    </>
  );
};

export default Loader;
