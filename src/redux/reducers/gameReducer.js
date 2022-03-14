import { gameActionType } from "../constant/gameActionType";
const initialState = { loading: false };

// (state, action) --------destructure action------> (state, {type, payload})  -----------
export const gameReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case gameActionType.GET_GAME_REQUEST:
      return (state = { ...state, loading: true });

    case gameActionType.GET_GAME_SUCCESS:
      return (state = {
        ...state,
        loading: false,
        data: payload.data,
        error: null,
      });

    case gameActionType.GET_GAME_FAILED:
      return {
        ...state,
        error: payload.error,
        loading: false,
      };

    default:
      return state;
  }
};
