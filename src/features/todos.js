import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
  name: "todo",
  initialState: { value: [] },
  reducers: {
    add: (state, action) => {                   
      state.value.push(action.payload);
    },
  },
});
export const { add } = todoSlice.actions;
export default todoSlice.reducer;
