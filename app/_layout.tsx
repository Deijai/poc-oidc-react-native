// app/_layout.tsx
import { AuthProvider } from '@/providers/AuthProvider';
import { Stack } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';

// 👇 ISSO AQUI TEM QUE FICAR EM UM ARQUIVO QUE SEMPRE CARREGA
WebBrowser.maybeCompleteAuthSession();

export default function RootLayout() {
    return (
        <AuthProvider>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="login-oidc" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="auth/callback" /> {/* opcional, se quiser explicitar */}
            </Stack>
        </AuthProvider>
    );
}
