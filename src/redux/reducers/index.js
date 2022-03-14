import { combineReducers } from "redux";
import { accessoryReducer } from "./accessoryReducer";
import { cartReducer } from "./cartReducer";
import { categoryReducer } from "./categoryReducer";
import { gameReducer } from "./gameReducer";
import initialState from "./initialState";
import { productReducer } from "./productReducer";
import { subcategoryReducer } from "./subcategoryReducer";

const rootReducers = combineReducers({
  categories: categoryReducer,
  subcategories: subcategoryReducer,
  games: gameReducer,
  accessories: accessoryReducer,
  product: productReducer,
  cart: cartReducer,
});

const reducers = function combinedRootReducer(state, action) {
  return action.type === "LOGOUT_SUCCESS"
    ? rootReducers(initialState, action)
    : rootReducers(state, action);
};

export default reducers;
