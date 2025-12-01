// app/auth/callback.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export default function AuthCallbackScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();

    useEffect(() => {
        console.log('🔁 Auth callback params', params);

        // Volta sempre para a tela de login,
        // onde o useOidcAuth está montado e vai tratar o response.
        router.replace('/login-oidc');
    }, [router, params]);

    return (
        <View
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
            }}
        >
            <ActivityIndicator />
            <Text style={{ marginTop: 12, textAlign: 'center' }}>
                Finalizando login...
            </Text>
        </View>
    );
}
