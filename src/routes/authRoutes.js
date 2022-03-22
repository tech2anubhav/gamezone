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
];
