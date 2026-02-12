import { BaseQueryFn } from "@reduxjs/toolkit/query";
import axios, { AxiosError, AxiosRequestConfig } from "axios";

const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: "" }
  ): BaseQueryFn<AxiosRequestConfig, unknown, unknown> =>
  async ({ url, headers, method = "GET", ...args }) => {
    try {
      const result = await axios({
        ...args,
        method,
        url: baseUrl + url,
        headers: {
          ...headers,
        },
      });
      return { data: result?.data };
    } catch (error) {
      const { response }: any = error as AxiosError;
      return {
        error: {
          status: response?.status,
          data: response?.data || response?.data?.message,
        },
      };
    }
  };

export default axiosBaseQuery;
