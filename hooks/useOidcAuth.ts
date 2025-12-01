// src/hooks/useOidcAuth.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as AuthSession from "expo-auth-session";
import { useEffect, useMemo, useState } from "react";

import {
    OIDC_AUTHORITY,
    OIDC_CLIENT_ID,
    OIDC_REDIRECT_PATH,
    OIDC_REDIRECT_SCHEME,
    OIDC_SCOPES,
} from "@/constants/oidcConfig";
import { exchangeOidcCodeForProtheusToken } from "@/services/authService";
import { Tokens, useAuthStore } from "@/store/authStore";

const STORAGE_KEY = "@auth_tokens_protheus_v1";

const discovery: AuthSession.DiscoveryDocument = {
    authorizationEndpoint: `${OIDC_AUTHORITY}/authorize`,
    // não precisamos de tokenEndpoint aqui, quem troca o code é o Protheus
};

export function useOidcAuth() {
    const { setTokens, clearTokens, tokens, isAuthenticated } = useAuthStore();
    const [loading, setLoading] = useState(false);

    let redirectUri = useMemo(
        () =>
            AuthSession.makeRedirectUri({
                scheme: OIDC_REDIRECT_SCHEME,
                path: OIDC_REDIRECT_PATH,
            }),
        []
    );

    redirectUri = 'pocoidcreactnative://auth/callback' // para funcionar no Expo Go

    const [request, response, promptAsync] = AuthSession.useAuthRequest(
        {
            clientId: OIDC_CLIENT_ID,
            scopes: OIDC_SCOPES,
            redirectUri,
            responseType: AuthSession.ResponseType.Code,
            usePKCE: false, // 👈 IMPORTANTÍSSIMO: igual ao Angular (sem code_challenge)
        },
        discovery
    );

    // Carregar tokens do storage
    const loadStoredTokens = async () => {
        try {
            setLoading(true);
            const data = await AsyncStorage.getItem(STORAGE_KEY);
            if (!data) return;

            const parsed: Tokens = JSON.parse(data);

            if (parsed.expiresAt && parsed.expiresAt < Date.now()) {
                console.log("🔁 Tokens expirados, limpando storage...");
                await AsyncStorage.removeItem(STORAGE_KEY);
                clearTokens();
                return;
            }

            console.log("✅ Tokens carregados do storage:", {
                hasAccessToken: !!parsed.accessToken,
                hasRefreshToken: !!parsed.refreshToken,
            });

            setTokens(parsed);
        } catch (error) {
            console.error("❌ Erro ao carregar tokens do storage:", error);
        } finally {
            setLoading(false);
        }
    };

    // Persistir tokens sempre que mudarem
    useEffect(() => {
        const persist = async () => {
            if (!tokens) {
                await AsyncStorage.removeItem(STORAGE_KEY);
                return;
            }

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
        };

        persist().catch((err) =>
            console.error("❌ Erro ao salvar tokens no storage:", err)
        );
    }, [tokens]);

    // Tratar retorno do fluxo OIDC
    useEffect(() => {
        const handleAuthResponse = async () => {
            if (!response) return;

            if (response.type !== "success") {
                console.log("🔁 Login OIDC não foi sucesso:", response.type);
                return;
            }

            try {
                setLoading(true);

                const code = (response as any).params?.code as string | undefined;

                if (!code) {
                    console.error("❌ Não veio 'code' no retorno do OIDC.");
                    return;
                }

                console.log("✅ Authorization code recebido:", code.substring(0, 15) + "...");

                // 👉 Aqui fazemos exatamente como o Angular:
                // Enviamos o 'code' para o Protheus /authentication/oidc/token
                const protheusTokens = await exchangeOidcCodeForProtheusToken(code);

                const expiresAt =
                    protheusTokens.expires_in && protheusTokens.expires_in > 0
                        ? Date.now() + protheusTokens.expires_in * 1000
                        : null;

                const newTokens: Tokens = {
                    accessToken: protheusTokens.access_token,
                    refreshToken: protheusTokens.refresh_token ?? null,
                    idToken: null, // o Protheus não está retornando id_token aqui
                    expiresAt,
                };

                setTokens(newTokens);
            } catch (error) {
                console.error("❌ Erro no fluxo OIDC -> Protheus:", error);
                clearTokens();
            } finally {
                setLoading(false);
            }
        };

        handleAuthResponse();
    }, [response, clearTokens, setTokens]);

    return {
        request,
        response,
        promptAsync,
        redirectUri,
        isAuthenticated,
        loading,
        loadStoredTokens,
    };
}
