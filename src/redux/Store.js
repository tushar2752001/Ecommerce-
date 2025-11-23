import { configureStore } from "@reduxjs/toolkit";
import { CounterSlice } from "./Slices/CounterSlice";

export const Store = configureStore({
  reducer: {
    cart: CounterSlice.reducer,
  },
});
