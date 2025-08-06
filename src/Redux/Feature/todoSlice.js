import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const todoSlice = createApi({
    reducerPath: "todoSlice",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/" }),
  
  
    endpoints: (builder) => ({
      getTodos: builder.query({
        query: () => "todos",
  
      }),
      addTodo: builder.mutation({
        query: (todo) => ({
          url: "todos",
          method: "POST",
          body: todo,
        }),
      }),

      

    }),
  });
  export default todoSlice;
  export const { useGetTodosQuery, useAddTodoMutation } = todoSlice;