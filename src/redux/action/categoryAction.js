import { categoryActionType } from "../constant/categoryActionType";
import { getData } from "../../config/index";
import { toast } from "react-toastify";

export const getCategories = () => async (dispatch) => {
  dispatch({ type: categoryActionType.GET_CATEGORY_REQUEST });
  const categories = await getData("categories/getAllCategories");
  const data = categories?.data;

  if (categories.status === 200) {
    dispatch({
      type: categoryActionType.GET_CATEGORY_SUCCESS,
      payload: { data },
    });
  } else {
    const error = categories.error;
    dispatch({
      type: categoryActionType.GET_CATEGORY_FAILED,
      payload: { error },
    });
    toast.error(error?.msg);
  }
};
