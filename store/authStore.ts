// src/store/authStore.ts
import { create } from "zustand";

export type Tokens = {
    accessToken: string | null;   // 🔑 token do PROTHEUS (/oidc/token)
    refreshToken: string | null;  // refresh token do Protheus (se usar)
    idToken: string | null;       // se em algum momento você quiser guardar o id_token do Identity
    expiresAt: number | null;     // timestamp em ms
};

interface AuthState {
    tokens: Tokens | null;
    isAuthenticated: boolean;
    setTokens: (t: Tokens) => void;
    clearTokens: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    tokens: null,
    isAuthenticated: false,

    setTokens: (t) =>
        set({
            tokens: t,
            isAuthenticated: !!t.accessToken, // autenticado = tem token do Protheus
        }),

    clearTokens: () =>
        set({
            tokens: null,
            isAuthenticated: false,
        }),
}));
