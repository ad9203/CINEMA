
import axios from "axios";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Attach JWT only to protected API requests
apiClient.interceptors.request.use((config) => {

    const publicAuthEndpoints = [
        "/auth/register",
        "/auth/login",
        "/auth/verify-email",
        "/auth/resend-verification",
        "/auth/forgot-password",
        "/auth/reset-password"
    ];

    const isPublicAuthRequest = publicAuthEndpoints.some(
        endpoint => config.url?.startsWith(endpoint)
    );

    if (isPublicAuthRequest) {
        delete config.headers.Authorization;
        return config;
    }

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default apiClient;
