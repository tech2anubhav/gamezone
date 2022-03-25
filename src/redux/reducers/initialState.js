const initialState = {
  user: {
    addresses: [],
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    picture: "",
    token: null,
  },

  reload: false,
  redirect: false,
  authenticating: false,
  loading: false,
  error: null,
  message: "",
};
export default initialState;
