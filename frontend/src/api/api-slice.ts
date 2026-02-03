// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "./api-const";
import { getToken } from "auth/auth-storage";

export const apiSlice = createApi({
  reducerPath: "",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      headers.append("Accept", "application/json, text/plain, */*");
      headers.append("Content-Type", "application/json;charset=utf-8");
      const token = getToken();
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Clients", "Appointments", "Experts", "Services"],
  endpoints: () => ({}),
});
