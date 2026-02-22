import axios, {
    AxiosError,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from "axios";

const baseUrl = process.env.NEXT_PUBLIC_EDB_BASE_URL;

const api = axios.create({
    baseURL: baseUrl,
    headers: {
        "Content-type": "application/json",
        "ngrok-skip-browser-warning": 1,
    },
});

const onRequest = async (request: InternalAxiosRequestConfig) => {
  return request;
};

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
  return Promise.reject(error);
};

const onResponse = (response: AxiosResponse): AxiosResponse => {
  return response;
};

const onResponseError = async (error: AxiosError): Promise<AxiosError> => {
  if (typeof window === "undefined") {
    return Promise.reject(error);
  }

  return Promise.reject(error);
};

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwt-token");
    console.log("token", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
api.interceptors.request.use(onRequest, onRequestError);
api.interceptors.response.use(onResponse, onResponseError);

export default api;