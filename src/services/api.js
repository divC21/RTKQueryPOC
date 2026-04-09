import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const toDoApi = createApi({
  reducerPath: "toDoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com",
  }),
  tagTypes: ["ToDo"],
  endpoints: (builder) => ({
    //query hook created from this key
    toDoList: builder.query({
      query: () => "/posts",
      providesTags: ["ToDo"],
    }),
    toDoItem: builder.query({
      query: (id) => `posts/${id}`,
      providesTags: ["ToDo"],
    }),
    addToDoItem: builder.mutation({
      query: (reqData) => ({
        url: "/posts",
        method: "POST",
        body: reqData,
      }),
      invalidatesTags: ["ToDo"],
    }),
    updateToDoItem: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `/posts/${id}`,
        method: "PUT",
        body: rest,
      }),
      invalidatesTags: ["ToDo"],
    }),
    deleteToDoItem: builder.mutation({
      query: (id) => ({
        url: `/posts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ToDo"],
    }),
  }),
});

export const {
  useToDoListQuery,
  useToDoItemQuery,
  useUpdateToDoItemMutation,
  useAddToDoItemMutation,
  useDeleteToDoItemMutation,
} = toDoApi;
