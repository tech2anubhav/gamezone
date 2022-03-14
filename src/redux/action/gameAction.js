import { gameActionType } from "../constant/gameActionType";
import { getData } from "../../config/index";
import { toast } from "react-toastify";

export const getGames = () => async (dispatch) => {
  dispatch({ type: gameActionType.GET_GAME_REQUEST });
  const games = await getData("game/getAllGames");

  if (games.status === 200) {
    const data = games?.data;

    dispatch({
      type: gameActionType.GET_GAME_SUCCESS,
      payload: { data },
    });
  } else {
    const error = games.error;

    dispatch({
      type: gameActionType.GET_GAME_FAILED,
      payload: { error },
    });
    toast.error(error?.msg);
  }
};
