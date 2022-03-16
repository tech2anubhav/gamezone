export const changeItem = (
  item,
  history,
  mode = localStorage.getItem("mode")
) => {
  let productType = "";
  let ID = "";
  let name = "";
  if (item.product) {
    mode = item.cart_item_id.includes(" - to play") ? "play" : "rent";
    item = item.product;
  }
  if ("gamename" in item) {
    productType = "game";
    ID = item.gameid;
    name = item.gamename;
  } else if ("accessoryname" in item) {
    productType = "accessory";
    ID = item.accessoryid;
    name = item.accessoryname;
    mode = "rent";
  } else {
    productType = "console";
    ID = item.subcategoryid;
    name = item.subcategoryname;
    mode = "rent";
  }

  history.push(`/productview/${mode}/${productType}/${name}/${ID}`);
};
