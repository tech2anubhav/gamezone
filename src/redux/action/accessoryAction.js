import { accessoryActionType } from "../constant/accessoryActionType";
import { getData } from "../../config/index";
import { toast } from "react-toastify";

export const getAccessories = () => async (dispatch) => {
  dispatch({ type: accessoryActionType.GET_ACCESSORY_REQUEST });
  const accessories = await getData("accessories/getAllAccessories");

  if (accessories.status === 200) {
    const data = accessories?.data;
    dispatch({
      type: accessoryActionType.GET_ACCESSORY_SUCCESS,
      payload: { data },
    });
  } else {
    const error = accessories.error;

    dispatch({
      type: accessoryActionType.GET_ACCESSORY_FAILED,
      payload: { error },
    });
    toast.error(error?.msg);
  }
};
