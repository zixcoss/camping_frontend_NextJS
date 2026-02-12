import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const countSlice = createSlice({
  name: "count",
  reducers: {
    increment(state) {
      state.count += 1;
    },
    decrement(state) {
      state.count -= 1;
    },
  },
  initialState,
});

export const { increment, decrement } = countSlice.actions;
export const countSelector = (state: { count: { count: number } }) =>
  state.count.count;
export default countSlice.reducer;
