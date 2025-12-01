// src/services/authService.ts
import { BASE_API } from "@/constants/oidcConfig";
import axios from "axios";

export type ProtheusTokenResponse = {
    access_token: string;
    refresh_token?: string;
    expires_in: number;
    token_type: string;
    scope?: string;
    hasMFA?: boolean;
    code?: string;
};

/**
 * Troca o authorization code OIDC por token do Protheus.
 *
 * Equivalente ao que o app Angular faz:
 * POST /rest/api/framework/v1/authentication/oidc/token
 * grant_type=authorization_code&code=...&flow=oidc
 */
export async function exchangeOidcCodeForProtheusToken(
    code: string
): Promise<ProtheusTokenResponse> {
    try {
        console.log("🔄 Trocando authorization code por token Protheus...");
        console.log("🎫 code (inicio):", code.substring(0, 15) + "...");

        const url = `${BASE_API}/api/framework/v1/authentication/oidc/token`;

        const form = new URLSearchParams();
        form.append("grant_type", "authorization_code");
        form.append("code", code);
        form.append("flow", "oidc");

        console.log("📦 Form enviado para /authentication/oidc/token:", form.toString());

        const response = await axios.post<ProtheusTokenResponse>(url, form.toString(), {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            timeout: 15000,
        });

        console.log(
            "✅ Token Protheus obtido:",
            response.data.access_token.substring(0, 25) + "..."
        );

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("❌ Detalhes do erro troca de token:", {
                status: error.response?.status,
                data: error.response?.data,
                url: error.config?.url,
            });
        }
        console.error("❌ Erro ao trocar tokens:", error);
        throw error;
    }
}
