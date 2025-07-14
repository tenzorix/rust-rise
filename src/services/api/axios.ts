import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_PROXY_URL = process.env.NEXT_PUBLIC_API_PROXY_URL;
const URL =
    process.env.NEXT_PUBLIC_ENVIRONMENT !== "development"
        ? API_URL
        : typeof window === "undefined"
          ? API_URL
          : API_PROXY_URL;

export const axiosInstance = axios.create({
    withCredentials: true,
    baseURL: URL,
});
