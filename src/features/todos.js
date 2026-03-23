import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
  name: "todo",
  initialState: { value: [] },
  reducers: {
    add: (state, action) => {
      state.value.push(action.payload);
    },
    remove: (state, action) => {
      state.value = state.value.filter((todo) => todo.id !== action.payload);
    },
    update: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.value.find((el) => el.id === id);
      if (todo) {
        todo.text = text;
      }
    },
    handleCompleted : (state, action) => {
      const todo = state.value.find(el => el.id === action.payload);
      if(todo){
        todo.completed = !todo.completed;
      }
    }
  },
});
export const { add, remove, update,handleCompleted } = todoSlice.actions;
export default todoSlice.reducer;
