import React, { Suspense } from "react";
// import CategoryInterface from "./Component/CategoryInterface";
// import DisplayAllCategory from "./Component/DisplayAllCategories";
// import AdminLogin from "./Component/AdminLogin";
// import AdminDashBoard from "./Component/AdminDashBoard";
// import SubCategoryInterface from "./Component/SubCategoryInterface";
// import DisplayAllSubCategories from "./Component/DisplayAllSubCategories";
// import GameInterface from "./Component/GameInterface";
// import DisplayGames from "./Component/DisplayGames";
// import AccessoriesInterface from "./Component/AccessoriesInterface";
// import DisplayAccessories from "./Component/DisplayAccessories";
// import { BrowserRouter as Router, Route } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { Redirect, Route, Switch } from "react-router-dom";
// import ConsoleList from "./Component/ClientView/ConsoleList";
// import QtySpinner from "./Component/ClientView/QtySpinner";
// import Home from "../src/Component/ClientView/Home";
// import ProductView from "./Component/ClientView/ProductView";
// import Termsandcondition from "./Component/Termsandcondition";
// import Displayterms from "./Component/Displayterms";
// import Document from "./Component/Documents";
// import Displaydocuments from "./Component/Displaydocuments";
// import PaymentGateWay from "./Component/ClientView/PaymentGateWay";
// import GamesPicture from "./Component/GamesPicture";
// import ConsolePicture from "./Component/ConsolePicture";
// import ShowCart from "./Component/ClientView/ShowCart";
// import SignUp from "./Component/ClientView/SignUp";
// import SignIn from "./Component/ClientView/SignIn";
// import SignInWithOtp from "./Component/ClientView/SignInWithOtp";
// import MyAccount from "./Component/ClientView/MyAccount";
import { ToastContainer } from "react-toastify";
import Footer from "./component/Footer";
import { customerRoutes } from "./routes/customerRoutes";
import { authRoutes } from "./routes/authRoutes";
import { useDispatch, useSelector } from "react-redux";
import { authActionType } from "./redux/constant/authActionType";

function App() {
  const dispatch = useDispatch();
  const { reload } = useSelector((state) => state?.auth);
  const { token } = useSelector((state) =>
    state?.auth?.user ? state.auth.user : ""
  );

  const handleReload = (path) => {
    dispatch({ type: authActionType.TURN_OFF_RELOAD });
    return path;
  };

  const customerRoute = customerRoutes.map((route, index) => {
    return route.component ? (
      <Route
        key={index}
        path={route.path}
        exact={route.exact}
        name={route.name}
        render={(props) =>
          route.path === "/sign_in" && reload ? (
            <Redirect to={handleReload("/")} />
          ) : route.path === "/sign_up" && reload ? (
            <Redirect to={handleReload("/sign_in")} />
          ) : (
            <route.component {...props} title={route.title} />
          )
        }
      />
    ) : null;
  });

  const authRoute = authRoutes.map((route, index) => {
    return route.component ? (
      <Route
        key={index}
        path={route.path}
        exact={route.exact}
        name={route.name}
        render={(props) =>
          !token ? (
            <Redirect to={"/sign_in"} />
          ) : (
            <route.component {...props} title={route.title} />
          )
        }
      />
    ) : null;
  });

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover={true}
        limit={3}
      />

      <Suspense fallback={<div className="loading">loading</div>}>
        <Switch>
          {authRoute}
          {customerRoute}
        </Switch>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;

/* <Router>
<Route
  strict
  exact
  component={CategoryInterface}
  path="/categoryinterface"
  history={props.history}
/>

<Route
  strict
  exact
  component={DisplayAllCategory}
  path="/displayallcategory"
  history={props.history}
/>

<Route
  strict
  exact
  component={AdminLogin}
  path="/adminlogin"
  history={props.history}
/>

<Route
  strict
  exact
  component={AdminDashBoard}
  path="/admindashboard"
  history={props.history}
/>

<Route
  strict
  exact
  component={SubCategoryInterface}
  path="/subcategoryinterface"
  history={props.history}
/>

<Route
  strict
  exact
  component={DisplayAllSubCategories}
  path="/displayallsubcategories"
  history={props.history}
/>

<Route
  strict
  exact
  component={AccessoriesInterface}
  path="/accesoriesinterface"
  history={props.history}
/>

<Route
  strict
  exact
  component={DisplayAccessories}
  path="/displayaccessories"
  history={props.history}
/>

<Route
  strict
  exact
  component={GameInterface}
  path="/gameinterface"
  history={props.history}
/>

<Route
  strict
  exact
  component={DisplayGames}
  path="/displaygames"
  history={props.history}
/>

<Route
  strict
  exact
  component={Header}
  path="/header"
  history={props.history}
/>

<Route
  strict
  exact
  component={Home}
  path="/"
  history={props.history}
  title={"Gamezone"}
/>

<Route
  strict
  exact
  component={ConsoleList}
  path="/consolelist"
  history={props.history}
/>

<Route
  strict
  exact
  component={QtySpinner}
  path="/qtyspinner"
  history={props.history}
/>

<Route
  strict
  exact
  component={ProductView}
  path="/productview/:productType/:productID"
  history={props.history}
/>

<Route
  strict
  exact
  component={Displaydocuments}
  path="/displaydocuments"
  history={props.history}
/>

<Route
  strict
  exact
  component={Document}
  path="/documents"
  history={props.history}
/>

<Route
  strict
  exact
  component={Displayterms}
  path="/displayterms"
  history={props.history}
/>

<Route
  strict
  exact
  component={Termsandcondition}
  path="/termsandcondition"
  history={props.history}
/>

<Route
  strict
  exact
  component={ConsolePicture}
  path="/consolepicture"
  history={props.history}
/>

<Route
  strict
  exact
  component={GamesPicture}
  path="/gamespicture"
  history={props.history}
/>

<Route
  strict
  exact
  component={AccessoriesInterface}
  path="/accessoriesinterface"
  history={props.history}
/>

<Route
  strict
  exact
  component={SignIn}
  path="/user_sign_in"
  history={props.history}
/>

<Route
  strict
  exact
  component={SignInWithOtp}
  path="/getotp"
  history={props.history}
/>

<Route
  strict
  exact
  component={MyAccount}
  path="/myaccount"
  history={props.history}
/>

<Route
  strict
  exact
  component={SignUp}
  path="/signupform"
  history={props.history}
/>

<Route
  strict
  exact
  component={ShowCart}
  path="/showcart"
  history={props.history}
/>

<Route
  strict
  exact
  component={PaymentGateWay}
  path="/paymentgateway"
  history={props.history}
/>
</Router> */
