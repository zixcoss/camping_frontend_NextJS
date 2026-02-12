import { configureStore } from "@reduxjs/toolkit";
import countReducer from "./slices/countSlice";
import { campingApi } from "./api/campingApi";

const reducer = {
  [campingApi.reducerPath]: campingApi.reducer,
  countReducer: countReducer,
};

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([
    campingApi.middleware,
  ]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;