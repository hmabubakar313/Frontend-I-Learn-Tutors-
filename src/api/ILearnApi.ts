import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

//make axios instance
const ILearnApi = axios.create({
  baseURL:
    import.meta.env.BACKEND_URL ||
    "https://updateddeploymentnew1-production.up.railway.app/api",
});

ILearnApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("authToken");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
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
