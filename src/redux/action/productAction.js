import { productActionType } from "../constant/productActionType";
import { postData } from "../../config/index";
import { toast } from "react-toastify";

export const getProduct = (body) => async (dispatch) => {
  dispatch({ type: productActionType.GET_PRODUCT_REQUEST });
  const products = await postData(`subcategory/getProduct/`, body);

  if (products.status === 200) {
    const data = products?.data;

    dispatch({
      type: productActionType.GET_PRODUCT_SUCCESS,
      payload: { data },
    });
  } else {
    const error = products.error;

    dispatch({
      type: productActionType.GET_PRODUCT_FAILED,
      payload: { error },
    });
    toast.error(error?.msg);
  }
};
