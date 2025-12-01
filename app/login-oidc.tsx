// app/(auth)/login-oidc.tsx
import { useOidcAuth } from "@/hooks/useOidcAuth";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const PRIMARY = "#045B8F";

export default function LoginOidcScreen() {
    const router = useRouter();
    const {
        isAuthenticated,
        request,
        promptAsync,
        redirectUri,
        loadStoredTokens,
        loading,
    } = useOidcAuth();

    useEffect(() => {
        loadStoredTokens();
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            router.replace("/(tabs)/branches");
        }
    }, [isAuthenticated, router]);

    const handleLogin = () => {
        if (!request) return;
        console.log("🚀 redirectUri que o Identity vai usar:", redirectUri);
        promptAsync();
    };

    const isBusy = loading || !request;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F7FA" }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <View
                    style={{
                        flex: 1,
                        paddingHorizontal: 24,
                        paddingTop: 32,
                        alignItems: "center",
                    }}
                >
                    {/* Logo TOTVS */}
                    <View
                        style={{
                            alignItems: "center",
                            marginBottom: 24,
                            marginTop: 24,
                        }}
                    >
                        <View
                            style={{
                                width: 80,
                                height: 80,
                                borderRadius: 40,
                                backgroundColor: PRIMARY,
                                alignItems: "center",
                                justifyContent: "center",
                                marginBottom: 12,
                            }}
                        >
                            <Image
                                // ajuste o caminho se necessário
                                source={require("@/assets/images/logo.png")}
                                resizeMode="contain"
                                style={{ width: 56, height: 56, tintColor: "#FFFFFF" }}
                            />
                        </View>
                        <Text
                            style={{
                                fontSize: 20,
                                fontWeight: "600",
                                color: PRIMARY,
                                textAlign: "center",
                            }}
                        >
                            TOTVS Identity
                        </Text>
                        <Text
                            style={{
                                fontSize: 13,
                                color: "#6B7280",
                                marginTop: 4,
                                textAlign: "center",
                            }}
                        >
                            Autenticação integrada ao Protheus
                        </Text>
                    </View>

                    {/* Card de login */}
                    <View
                        style={{
                            width: "100%",
                            backgroundColor: "#FFFFFF",
                            borderRadius: 16,
                            padding: 20,
                            shadowColor: "#000",
                            shadowOpacity: 0.06,
                            shadowRadius: 10,
                            shadowOffset: { width: 0, height: 4 },
                            elevation: 3,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: "600",
                                marginBottom: 8,
                                color: "#111827",
                            }}
                        >
                            Entrar com OIDC
                        </Text>

                        <Text
                            style={{
                                fontSize: 12,
                                color: "#6B7280",
                                marginBottom: 16,
                            }}
                            numberOfLines={2}
                        >
                            Você será redirecionado para a tela de login TOTVS Identity para
                            validar suas credenciais.
                        </Text>

                        {/* redirectUri só para debug / confirmação */}
                        <View
                            style={{
                                backgroundColor: "#F3F4F6",
                                borderRadius: 8,
                                padding: 8,
                                marginBottom: 16,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 10,
                                    color: "#6B7280",
                                }}
                                numberOfLines={2}
                            >
                                redirectUri: {redirectUri}
                            </Text>
                        </View>

                        <TouchableOpacity
                            onPress={handleLogin}
                            disabled={isBusy}
                            style={{
                                height: 48,
                                borderRadius: 999,
                                backgroundColor: isBusy ? "#9CA3AF" : PRIMARY,
                                alignItems: "center",
                                justifyContent: "center",
                                flexDirection: "row",
                            }}
                        >
                            {isBusy ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text
                                    style={{
                                        color: "#FFFFFF",
                                        fontSize: 15,
                                        fontWeight: "600",
                                    }}
                                >
                                    Entrar com TOTVS Identity
                                </Text>
                            )}
                        </TouchableOpacity>

                        <Text
                            style={{
                                fontSize: 11,
                                color: "#9CA3AF",
                                textAlign: "center",
                                marginTop: 12,
                            }}
                        >
                            Ao continuar, você concorda com os termos de uso da sua empresa.
                        </Text>
                    </View>

                    {/* Rodapé */}
                    <View
                        style={{
                            marginTop: 24,
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ fontSize: 11, color: "#9CA3AF" }}>
                            © {new Date().getFullYear()} TOTVS • Ambiente de testes OIDC
                        </Text>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
