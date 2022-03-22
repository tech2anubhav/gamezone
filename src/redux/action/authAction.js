import { toast } from "react-toastify";
import { postData } from "../../config";
import { authActionType } from "../constant/authActionType";

export const handleUserSingIn = (data) => async (dispatch) => {
  dispatch({ type: authActionType.USER_SIGNIN_REQUEST });
  const result = await postData("userdetail/checkUser", data);

  if (result.status === 200) {
    const data = result.data;
    dispatch({
      type: authActionType.USER_SIGNIN_SUCCESS,
      payload: { data: data.data, token: data.token },
    });
    toast.success(result.message);
  } else {
    console.log(result);
    const error = result.error;
    dispatch({ type: authActionType.USER_SIGNIN_FAILED, payload: { error } });
    toast.error(error);
  }
};

export const fetchAllAddresses = async (body) => {
  let result = await postData("userAddress/displayall", body);
  console.log(result);
};
