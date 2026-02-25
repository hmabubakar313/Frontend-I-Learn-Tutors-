import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";

const BASE_URL = `${import.meta.env.VITE_API_ENDPOINT}/api`;

//make axios instance
const apiClient = axios.create({
	baseURL: BASE_URL,
});

apiClient.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		const token = localStorage.getItem("authToken");
		if (token && config.headers) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error: AxiosError) => Promise.reject(error),
);

apiClient.interceptors.response.use(
	(response: AxiosResponse) => response.data,
	(error: AxiosError) => {
		if (error.response?.status === 401) {
			// Logout and redirect
		}
		return Promise.reject(error.response?.data);
	},
);

export default apiClient;
