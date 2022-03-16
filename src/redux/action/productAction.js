import { productActionType } from "../constant/productActionType";
import { postData } from "../../config/index";
import { toast } from "react-toastify";

export const getProduct = (body) => async (dispatch) => {
  dispatch({ type: productActionType.GET_PRODUCT_REQUEST });
  const response = await postData(`subcategory/getProduct/`, body);
  console.log("res---->", response);
  if (response.status === 200) {
    const data = response?.data;

    dispatch({
      type: productActionType.GET_PRODUCT_SUCCESS,
      payload: { data },
    });
  } else {
    const error = response.msg;

    dispatch({
      type: productActionType.GET_PRODUCT_FAILED,
      payload: { error },
    });
    toast.error(error);
  }
};
