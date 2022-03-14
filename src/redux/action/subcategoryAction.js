import { subcategoryActionType } from "../constant/subcategoryActionType";
import { getData } from "../../config/index";
import { toast } from "react-toastify";

export const getSubcategories = () => async (dispatch) => {
  dispatch({ type: subcategoryActionType.GET_SUBCATEGORY_REQUEST });
  const subcategories = await getData("subcategory/getAllSubcategories");
  const data = subcategories?.data;
  if (subcategories.status === 200) {
    dispatch({
      type: subcategoryActionType.GET_SUBCATEGORY_SUCCESS,
      payload: { data },
    });
  } else {
    const error = subcategories.error;
    dispatch({
      type: subcategoryActionType.GET_SUBCATEGORY_FAILED,
      payload: { error },
    });
    toast.error(error?.message);
  }
};
