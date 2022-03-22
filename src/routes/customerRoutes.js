import ProductView from "../pages/product/ProductView";
import Home from "../pages/index";
import Consolelist from "../pages/ConsoleList";

export const customerRoutes = [
  {
    strict: true,
    exact: true,
    component: Home,
    path: "/",
    title: "Gamezone",
    name: "gamezone",
  },
  {
    strict: true,
    exact: true,
    component: ProductView,
    path: "/productview/:mode/:productType/:productName/:productID",
    title: "Gamezone",
    name: "gamezone",
  },
  {
    strict: true,
    exact: true,
    component: Consolelist,
    path: "/product_list/:categoryName/:categoryID",
    title: "Console List",
    name: "console_list",
  },
];
