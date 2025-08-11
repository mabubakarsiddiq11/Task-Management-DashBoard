import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const todoApi = createApi({
    reducerPath: "todoApi",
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
  export default todoApi;
  export const { useGetTodosQuery, useAddTodoMutation } = todoApi;




