import { configureStore } from "@reduxjs/toolkit";
import apiSlice from "./Feature/todoApi";
import todoReducer from "./Feature/TodoData"

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    todo: todoReducer,
  },
  middleware: (prevMiddleware) => prevMiddleware().concat(apiSlice.middleware),
});