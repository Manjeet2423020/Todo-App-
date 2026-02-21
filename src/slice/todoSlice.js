import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
  isModalOpen: false,
  searchText: "",
  filter: "all",
  theme: "light",
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    openModal: (state) => {
      state.isModalOpen = true;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
    },
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        title: action.payload,
        completed: false,
      });
      state.isModalOpen = false;
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find((item) => item.id === action.payload);

      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const {
  openModal,
  closeModal,
  addTodo,
  toggleTodo,
  setSearchText,
  setFilter,
  toggleTheme,
} = todoSlice.actions;
export default todoSlice.reducer;
