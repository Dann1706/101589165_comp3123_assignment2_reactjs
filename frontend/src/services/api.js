import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isAuthRequest =
            error.config?.url?.includes("/user/login") ||
            error.config?.url?.includes("/user/signup");

        if (error.response?.status === 401 && !isAuthRequest) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.replace("/login");
        }

        if (error.response?.status === 429) {
            error.response.data = {
                message: "Too many requests. Please wait a few minutes and try again.",
            };
        }
        return Promise.reject(error);
    }
);

export default api;