const initialState = {
  token: null,
  user: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country_code: "",
    profile: "",
    default_address: { latitude: 0, longitude: 0, area: "", address: "" },
    device_token: "",
    device_type: "",
  },

  reload: false,
  redirect: false,
  authenticate: false,
  authenticating: false,
  loading: false,
  error: null,
  message: "",
};
export default initialState;
