import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const toDoApi = createApi({
  reducerPath: "toDoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com",
  }),
  endpoints: (builder) => ({
    toDoList: builder.query({
      query: () => "/posts",
    }),
    toDoItem: builder.query({
      query: (id) => `posts/${id}`,
    }),
  }),
});

export const { useToDoListQuery } = toDoApi;
