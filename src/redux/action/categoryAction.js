import { categoryActionType } from "../constant/categoryActionType";
import { getData } from "../../config/index";
import { toast } from "react-toastify";

export const getCategories = () => async (dispatch) => {
  dispatch({ type: categoryActionType.GET_CATEGORY_REQUEST });
  const response = await getData("categories/getAllCategories");
  const data = response?.data;
  console.log("error->", response.error);
  if (response.status === 200) {
    dispatch({
      type: categoryActionType.GET_CATEGORY_SUCCESS,
      payload: { data },
    });
  } else {
    const error = response.error;
    dispatch({
      type: categoryActionType.GET_CATEGORY_FAILED,
      payload: { error },
    });
    toast.error(error?.msg);
  }
};
