const initialState = {
  token: null,
  user: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    picture: "",
    default_address: {
      latitude: 0,
      longitude: 0,
      area: "",
      address: "",
      city: "",
      state: "",
      zipcode: "",
    },
    addressStatus: false,
    device_token: "",
    device_type: "",
  },

  reload: false,
  redirect: false,
  authenticating: false,
  loading: false,
  error: null,
  message: "",
};
export default initialState;
