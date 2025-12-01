// app/(tabs)/index.tsx
import React from 'react';
import { Text, View } from 'react-native';

export default function HomeScreen() {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 18 }}>Bem-vindo! 👋</Text>
            <Text style={{ marginTop: 8, color: '#666', textAlign: 'center' }}>
                Use a aba "Filiais" para listar as filiais do Protheus.
            </Text>
        </View>
    );
}
