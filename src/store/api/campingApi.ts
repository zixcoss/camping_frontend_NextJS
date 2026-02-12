import axiosBaseQuery from "@/lib/api/axios-base";
import {
  Camping,
  Center,
  InputsCamping,
  MyCampingResponse,
} from "@/types/CampingType";
import { createApi } from "@reduxjs/toolkit/query/react";

const apiUrl = process.env.NEXT_PUBLIC_API_URL as string;

export const campingApi = createApi({
  reducerPath: "campingApi",
  baseQuery: axiosBaseQuery({ baseUrl: apiUrl }),
  tagTypes: ["Campings", "MyCampings"],
  endpoints: (builder) => ({
    getCampingList: builder.query<
      { landmarks: Camping[]; center: Center },
      { search: string | null; category: string | null } | void
    >({
      query: (params) => {
        const { search, category } = params ?? {};
        if (search || category) {
          return {
            url: `/filter-camping/null?search=${search}&category=${category}`,
          };
        } else {
          return { url: "/campings/null" };
        }
      },
      transformResponse: (response: any) => response.data,
      providesTags: ["Campings"],
    }),
    getCamping: builder.query<Camping, string>({
      query: (code) => ({
        url: `/camping/${code}`,
      }),
      transformResponse: (response: any) => response.data,
    }),
    createCamping: builder.mutation({
      query: (data: InputsCamping) => ({
        url: "/create-camping",
        method: "post",
        data,
      }),
      invalidatesTags: ["Campings"],
    }),
    updateCamping: builder.mutation({
      query: (data: InputsCamping) => ({
        url: "/update-camping",
        method: "put",
        data,
      }),
      invalidatesTags: ["Campings", "MyCampings"],
    }),
    uploadImage: builder.mutation({
      query: (form: FormData) => ({
        url: "/images/upload",
        method: "post",
        data: form,
      }),
    }),
    getMyCampingList: builder.query<MyCampingResponse[], void>({
      query: () => ({
        url: "/my-camping",
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ["MyCampings"],
    }),
  }),
});

export const {
  useGetCampingListQuery,
  useGetCampingQuery,
  useCreateCampingMutation,
  useUploadImageMutation,
  useGetMyCampingListQuery,
  useUpdateCampingMutation,
} = campingApi;
