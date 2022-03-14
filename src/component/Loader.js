import React from "react";
import { css } from "@emotion/react";
import ScaleLoader from "react-spinners/ScaleLoader";

const Loader = ({ height, width }) => {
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
        color="#ec2475"
        loading={true}
        css={override}
        height={height ? height : 50}
        width={width ? width : 10}
      />
    </>
  );
};

export default Loader;
