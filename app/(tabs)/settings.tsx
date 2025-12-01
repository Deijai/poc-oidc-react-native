import { useAuthStore } from "@/store/authStore";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
    const { clearTokens } = useAuthStore();
    const router = useRouter();

    const handleLogout = async () => {
        clearTokens();
        await SecureStore.deleteItemAsync("oidc_tokens");
        router.replace("/login-oidc");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Configurações</Text>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutText}>Sair</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 24,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
    },
    logoutButton: {
        backgroundColor: "#d9534f",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    logoutText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
