import { useState } from "react";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import Select from "react-select";
import { changeItem } from "./Common";

export default function SearchBar() {
  const consoles = useSelector((state) => state.subcategories?.data);
  const games = useSelector((state) => state?.games?.data);
  const accessories = useSelector((state) => state?.accessories?.data);
  const history = useHistory();

  const [myOptions, setMyOptions] = useState([]);

  const selectStyles = {
    control: (defaultStyles) => ({
      ...defaultStyles,
      border: 0,
      boxShadow: "none",
      cursor: "text",
    }),
    clearIndicator: (defaultStyles) => ({
      ...defaultStyles,
      cursor: "pointer",
    }),
    option: (defaultStyles, { isFocused, isSelected }) => ({
      ...defaultStyles,
      color: isFocused ? "#fff" : "#1289A7",
      cursor: isFocused ? "pointer" : "",
      fontWeight: isFocused ? 700 : 400,
      backgroundImage: isFocused
        ? "linear-gradient(to left, #1289A7  50%, #60a3bc 50%)"
        : "",
      backgroundPosition: "0%",
      backgroundSize: "200%",
      transition: "0.6s !important",
      "&:hover": {
        backgroundPosition: "100%",
      },
    }),

    menuList: (defaultStyles) => ({
      ...defaultStyles,
      padding: 0,
    }),
    placeholder: (defaultStyles) => ({
      ...defaultStyles,
      color: "#1289A7",
    }),
  };

  const searchBar = (input) => {
    input = input.toUpperCase();
    let match = [];

    if (input.length === 0) {
      setMyOptions([]);
      return;
    }

    match = [
      ...consoles
        .filter((item) => item.subcategoryname.toUpperCase().includes(input))
        .map((item) => ({ label: item.subcategoryname, item: item })),

      ...accessories
        .filter((item) => item.accessoryname.toUpperCase().includes(input))
        .map((item) => ({ label: item.accessoryname, item: item })),

      ...games
        .filter((item) => item.gamename.toUpperCase().includes(input))
        .map((item) => ({ label: item.gamename, item: item })),
    ];
    setMyOptions(match);
  };

  return (
    <Select
      placeholder={"Search for consoles, games, accessories etc.."}
      options={myOptions}
      styles={selectStyles}
      onChange={(item) => item && changeItem(item.item, history)}
      onInputChange={searchBar}
      isClearable={true}
      menuIsOpen={myOptions.length}
      components={{
        DropdownIndicator: () => null,
        IndicatorSeparator: () => null,
      }}
    />
  );
}
