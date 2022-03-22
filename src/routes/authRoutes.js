import MyAccount from "../pages/auth/myAccount/index";
import MyProfile from "../pages/auth/myAccount/profile";
import SignIn from "../pages/auth/SignIn";
// import MobileRegistration from "../pages/auth/SignInWithOtp";

export const authRoutes = [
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
    component: MyAccount,
    path: "/my_account",
    title: "My Account",
    name: "myuAccount",
  },
  {
    strict: true,
    exact: true,
    component: MyAccount,
    path: "/my_account/my_addresses",
    title: "My Addresses",
    name: "myuAddresses",
  },
  {
    strict: true,
    exact: true,
    component: MyProfile,
    path: "/my_account/my_profile",
    title: "My Profile",
    name: "myProfile",
  },
];
