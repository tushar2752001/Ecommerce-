import { createSlice } from "@reduxjs/toolkit";

export const CounterSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    add: (state, actions) => {
      state.push(actions.payload);
    }, //add function//
    remove: (state, actions) => {
      return state.filter((item) => item == actions.payload);
    }, // remove function//
  },
});

export const { add, remove } = CounterSlice.actions;

export default CounterSlice.reducer;
