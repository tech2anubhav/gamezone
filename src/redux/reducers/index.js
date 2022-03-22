import { combineReducers } from "redux";
import { accessoryReducer } from "./accessoryReducer";
import { authReducer } from "./authReducer";
import { cartReducer } from "./cartReducer";
import { categoryReducer } from "./categoryReducer";
import { gameReducer } from "./gameReducer";
import initialState from "./initialState";
import { productReducer } from "./productReducer";
import { subcategoryReducer } from "./subcategoryReducer";

const rootReducers = combineReducers({
  accessories: accessoryReducer,
  auth: authReducer,
  cart: cartReducer,
  categories: categoryReducer,
  games: gameReducer,
  product: productReducer,
  subcategories: subcategoryReducer,
});

const reducers = function combinedRootReducer(state, action) {
  return action.type === "LOGOUT_SUCCESS"
    ? rootReducers(initialState, action)
    : rootReducers(state, action);
};

export default reducers;
