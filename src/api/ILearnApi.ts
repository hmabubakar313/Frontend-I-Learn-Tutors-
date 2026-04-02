import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

//make axios instance
const ILearnApi = axios.create({
  baseURL:
    import.meta.env.VITE_BACKEND_URL ||
    "https://backend-development-2f3f.up.railway.app/api/",
});

ILearnApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    const tokenType = localStorage.getItem("token_type") || "Bearer";
    if (token && config.headers) {
      config.headers.Authorization = `${tokenType} ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

ILearnApi.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // toast.error("Unauthorized access");
      //logout func here
    }
    return Promise.reject(error.response?.data);
  },
);

export default ILearnApi;
