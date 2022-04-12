import { toast } from "react-toastify";
import { postData, postDataAndImage } from "../../config";
import { authActionType } from "../constant/authActionType";
import { cartActionType } from "../constant/cartActionType";

export const handleUserSingIn =
  ({ userName, password, cartItems, price, discount, totalAmount }) =>
  async (dispatch) => {
    dispatch({ type: authActionType.USER_SIGNIN_REQUEST });
    const response = await postData("userdetail/checkUser", {
      userName,
      password,
    });
    if (response?.status === 200) {
      const data = response?.data;
      toast.success(response?.message);
      dispatch({
        type: authActionType.USER_SIGNIN_SUCCESS,
        payload: { data: data },
      });
      dispatch(
        getUserCart({
          cartId: data?.phone,
          cartItems,
          price,
          discount,
          totalAmount,
        })
      );
    } else {
      const error = response?.error;
      dispatch({ type: authActionType.USER_SIGNIN_FAILED, payload: { error } });
      toast.error(error);
    }
  };

export const handleUserLogout = () => {
  localStorage.clear();
  window.location.reload();
};

export const getUserCart = (body) => async (dispatch) => {
  dispatch({ type: cartActionType.GET_USER_CART_REQUEST });
  const response = await postData("userCart/getCart", body);
  if (response?.status === 200) {
    dispatch({
      type: cartActionType.GET_USER_CART_SUCCESS,
      payload: { cart: response?.data },
    });
  } else {
    dispatch({
      type: cartActionType.GET_USER_CART_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const getAllAddresses = (body) => async (dispatch) => {
  dispatch({ type: authActionType.GET_USER_ADDRESS_REQUEST });
  const response = await postData("userAddress/getAll", body);

  if (response?.status === 200) {
    dispatch({
      type: authActionType.GET_USER_ADDRESS_SUCCESS,
      payload: { addresses: response?.data },
    });
  } else {
    dispatch({
      type: authActionType.GET_USER_ADDRESS_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const verifyAndUpdate = (body) => async (dispatch) => {
  dispatch({ type: authActionType.UPDATE_USER_PROFILE_REQUEST });

  const response = await postData(`userVerification/verifyUser`, body);
  if (response?.status === 200) {
    if (body.otpFor === "updateProfile")
      dispatch({
        type: authActionType.UPDATE_USER_PROFILE_SUCCESS,
        payload: { user: response?.data },
      });
    else if (body.otpFor === "login") {
      dispatch({
        type: authActionType.USER_SIGNIN_SUCCESS,
        payload: { data: response?.data },
      });
      dispatch(
        getUserCart({
          cartId: response?.data?.phone,
          cartItems: body.cartItems,
          price: body.price,
          discount: body.discount,
          totalAmount: body.totalAmount,
        })
      );
    } else if (body.otpFor === "register") {
      handleUserRegistration(dispatch);
    } else {
      dispatch(resetOtp());
    }
    toast.success(response?.message);
  } else {
    dispatch({
      type: authActionType.UPDATE_USER_PROFILE_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

const handleUserRegistration = (dispatch) => {
  dispatch({ type: authActionType.USER_REGISTRATION_SUCCESS });
};

export const UpdateProfileImage =
  ({ image, callback }) =>
  async (dispatch) => {
    dispatch({ type: authActionType.UPDATE_USER_IMAGE_REQUEST });
    const config = { headers: { "content-type": "multipart/form-data" } };
    const response = await postDataAndImage(
      `userdetail/updateUserImage`,
      image,
      config
    );
    callback.loading(false);

    if (response?.status === 200) {
      callback.loading(false);
      callback.setPreview(response?.image);
      dispatch({
        type: authActionType.UPDATE_USER_IMAGE_SUCCESS,
        payload: { newImage: response?.image },
      });
      toast.success(response?.message);
    } else {
      dispatch({
        type: authActionType.UPDATE_USER_IMAGE_FAILED,
        payload: { error: response?.error },
      });
      callback.loading(false);
      toast.error(response?.error);
    }
  };

export const addNewAddress = (body, close) => async (dispatch) => {
  dispatch({ type: authActionType.ADD_NEW_ADDRESS_REQUEST });

  const response = await postData("userAddress/addAddress", body);
  if (response?.status === 200) {
    dispatch({
      type: authActionType.ADD_NEW_ADDRESS_SUCCESS,
      payload: { newAddress: response?.address },
    });
    close();
    toast.success(response?.message);
  } else {
    dispatch({
      type: authActionType.ADD_NEW_ADDRESS_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const updateAddress = (body, close) => async (dispatch) => {
  dispatch({ type: authActionType.UPDATE_ADDRESS_REQUEST });

  const response = await postData("userAddress/updateAddress", body);
  if (response?.status === 200) {
    dispatch({
      type: authActionType.UPDATE_ADDRESS_SUCCESS,
      payload: { address: response?.address },
    });
    close();
    toast.success(response?.message);
  } else {
    dispatch({
      type: authActionType.UPDATE_ADDRESS_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const deleteAddress = (body) => async (dispatch) => {
  dispatch({ type: authActionType.DELETE_ADDRESS_REQUEST });

  const response = await postData("userAddress/deleteAddress", body);
  if (response?.status === 200) {
    dispatch({
      type: authActionType.DELETE_ADDRESS_SUCCESS,
      payload: { addressId: response?.addressId },
    });
    toast.success(response?.message);
  } else {
    dispatch({
      type: authActionType.DELETE_ADDRESS_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const makeDefault = (body) => async (dispatch) => {
  dispatch({ type: authActionType.MAKE_DEFAULT_ADDRESS_REQUEST });

  const response = await postData("userAddress/makeDefault", body);
  if (response?.status === 200) {
    dispatch({
      type: authActionType.MAKE_DEFAULT_ADDRESS_SUCCESS,
      payload: { addressId: response?.addressId },
    });
    toast.success(response?.message);
  } else {
    dispatch({
      type: authActionType.MAKE_DEFAULT_ADDRESS_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const generateOtp = (body) => async (dispatch) => {
  dispatch({ type: authActionType.GET_OTP_REQUEST });

  const response = await postData("userVerification/generateOtp", body);

  if (response?.status === 200) {
    dispatch({
      type: authActionType.GET_OTP_SUCCESS,
      payload: { otp: response?.message },
    });
    toast.success(response?.message);
  } else {
    dispatch({
      type: authActionType.GET_OTP_FAILED,
      payload: { error: response?.error },
    });
    toast.error(response?.error);
  }
};

export const resetOtp = () => async (dispatch) => {
  dispatch({ type: authActionType.RESET_OTP });
};

export const handleAdminLogin = (body) => async (dispatch) => {
  dispatch({ type: authActionType.ADMIN_SIGNIN_REQUEST });
  const response = await postData("admin/login", body);
  if (response?.status === 200) {
    const data = response?.data;
    toast.success(response?.message);
    dispatch({
      type: authActionType.ADMIN_SIGNIN_SUCCESS,
      payload: { data: { ...data, role: "admin" } },
    });
  } else {
    const error = response?.error;
    dispatch({ type: authActionType.ADMIN_SIGNIN_FAILED, payload: { error } });
    toast.error(error);
  }
};
