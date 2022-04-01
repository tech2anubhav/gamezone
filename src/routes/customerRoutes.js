import ProductView from "../pages/product/ProductView";
import Home from "../pages/index";
import ProductList from "../pages/product/ProductList";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUp";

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
    component: ProductList,
    path: "/product_list/:categoryName/:categoryID",
    title: "Console List",
    name: "console_list",
  },
  {
    strict: true,
    exact: true,
    component: SignIn,
    path: "/sign_in",
    title: "Sign In",
    name: "signIn",
  },
  {
    strict: true,
    exact: true,
    component: SignUp,
    path: "/sign_up",
    title: "Sign Up",
    name: "signUp",
  },
];
