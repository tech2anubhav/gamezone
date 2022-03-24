const initialState = {
  token: null,
  user: {
    addresses: [],
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    picture: "",
  },

  reload: false,
  redirect: false,
  authenticating: false,
  loading: false,
  error: null,
  message: "",
};
export default initialState;
