import Checkout from "../pages/auth/checkout";
import MyAddresses from "../pages/auth/myAccount/address";
import MyAccount from "../pages/auth/myAccount/index";
import MyProfile from "../pages/auth/myAccount/profile";

export const authRoutes = [
  {
    strict: true,
    exact: true,
    component: MyAccount,
    path: "/my_account/:phone",
    title: "My Account",
    name: "myuAccount",
  },
  {
    strict: true,
    exact: true,
    component: MyAddresses,
    path: "/my_account/my_addresses/:phone",
    title: "My Addresses",
    name: "myAddresses",
  },
  {
    strict: true,
    exact: true,
    component: MyProfile,
    path: "/my_account/my_profile/:phone",
    title: "My Profile",
    name: "myProfile",
  },
  {
    strict: true,
    exact: true,
    component: Checkout,
    path: "/checkout",
    title: "Checkout",
    name: "checkout",
  },
];
