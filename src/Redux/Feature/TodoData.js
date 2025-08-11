import { createSlice } from "@reduxjs/toolkit";

const TodoData = createSlice({
  name: "TodoData",
  initialState: {
    todos: [],
    filter: [],
  },
  reducers: {
    setTodo: (state, action) => {
      state.todos = action.payload;
      state.filter = action.payload;
    },
    searchTodo: (state, action) => {
      const QData = action.payload.toLowerCase();
      {
        QData === ""
          ? (state.filter = state.todos)
          : (state.filter = state.todos.filter((item) =>
              item?.title.toLowerCase().includes(QData)
            ));
      }
    },
    toggleTodoCompletion: (state, action) => {
      const { id } = action.payload;
      const todo = state.todos.find(todo => todo.id === id);
      const filterTodo = state.filter.find(todo => todo.id === id);
      
      if (todo) {
        todo.completed = !todo.completed;
      }
      if (filterTodo) {
        filterTodo.completed = !filterTodo.completed;
      }
    },
  },
});

export default TodoData.reducer;
export const { setTodo, searchTodo, toggleTodoCompletion } = TodoData.actions;
