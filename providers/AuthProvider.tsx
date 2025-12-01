import { useAuthStore } from "@/store/authStore";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";

export function AuthProvider({ children }: any) {
    const { setTokens } = useAuthStore();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            const raw = await SecureStore.getItemAsync("oidc_tokens");
            if (raw) {
                try {
                    setTokens(JSON.parse(raw));
                } catch { }
            }
            setLoading(false);
        };
        load();
    }, []);

    if (loading) return null;

    return children;
}
