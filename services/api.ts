// src/services/api.ts
import { BASE_API } from "@/constants/oidcConfig";
import { useAuthStore } from "@/store/authStore";
import axios from "axios";

export const api = axios.create({
    baseURL: BASE_API,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        const { tokens } = useAuthStore.getState();

        console.log("tokens no interceptor:", tokens);
        console.log(
            "tokens no interceptor ==> accessToken (Protheus):",
            tokens?.accessToken?.substring(0, 25) + "..."
        );

        console.log("📤 Requisição:", {
            url: config.url,
            baseURL: config.baseURL,
            method: config.method,
            hasToken: !!tokens?.accessToken,
        });

        if (tokens?.accessToken) {
            config.headers.Authorization = `Bearer ${tokens.accessToken}`;
        }

        return config;
    },
    (error) => {
        console.error("❌ Erro no interceptor de request:", error);
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        console.log("📥 Resposta recebida:", {
            url: response.config.url,
            status: response.status,
        });
        return response;
    },
    (error) => {
        console.error("❌ Erro na resposta:", {
            message: error.message,
            url: error.config?.url,
            status: error.response?.status,
            data: error.response?.data,
        });
        return Promise.reject(error);
    }
);
