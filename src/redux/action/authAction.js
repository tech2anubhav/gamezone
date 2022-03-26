import { toast } from "react-toastify";
import { postData, postDataAndImage } from "../../config";
import { authActionType } from "../constant/authActionType";

export const handleUserSingIn = (data) => async (dispatch) => {
  dispatch({ type: authActionType.USER_SIGNIN_REQUEST });
  const response = await postData("userdetail/checkUser", data);
  console.log(response);
  if (response?.status === 200) {
    const data = response.data;
    dispatch({
      type: authActionType.USER_SIGNIN_SUCCESS,
      payload: { data: data.data, token: data.token },
    });
    toast.success(response.message);
  } else {
    console.log(response);
    const error = response.error;
    dispatch({ type: authActionType.USER_SIGNIN_FAILED, payload: { error } });
    toast.error(error);
  }
};

export const fetchAllAddresses = (body) => async (dispatch) => {
  let response = await postData("userAddress/getAll", body);
  console.log(response);
};

export const UpdateUserProfile = (body) => async (dispatch) => {
  dispatch({ type: authActionType.UPDATE_USER_PROFILE_REQUEST });

  const response = await postData(`userdetail/updateUserData`, body);
  if (response?.status === 200) {
    dispatch({
      type: authActionType.UPDATE_USER_PROFILE_SUCCESS,
      payload: { user: response.data },
    });
    toast.success(response.message);
  } else {
    dispatch({
      type: authActionType.UPDATE_USER_PROFILE_FAILED,
      payload: { error: response.error },
    });
    toast.success(response.error);
  }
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
      callback.setPreview(response.image);
      dispatch({
        type: authActionType.UPDATE_USER_IMAGE_SUCCESS,
        payload: { newImage: response.image },
      });
      toast.success(response.message);
    } else {
      dispatch({ type: authActionType.UPDATE_USER_IMAGE_FAILED });
      callback.loading(false);
      toast.success(response.error);
    }
  };
