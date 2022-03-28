import ProductView from "../pages/product/ProductView";
import Home from "../pages/index";
import Consolelist from "../pages/ConsoleList";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUpForm";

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
