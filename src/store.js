
import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import counterReducer from "./counterReducer.js";

const loggerMiddleware = (storeAPI) => (next) => (action) => {
  console.log("Dispatching action:", action);
  const result = next(action);
  console.log("Next state:", storeAPI.getState());
  return result;
};


const rootReducer = combineReducers({
  counter: counterReducer,
});


const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;


const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(loggerMiddleware))
);

export default store;
