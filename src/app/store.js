import { configureStore } from "@reduxjs/toolkit";
import { toDoApi } from "../services/api";
export const store = configureStore({
  reducer: {
    [toDoApi.reducerPath]: toDoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(toDoApi.middleware),
});
