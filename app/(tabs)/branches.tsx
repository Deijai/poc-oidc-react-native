// app/(tabs)/branches.tsx
import { useBranchStore } from "@/store/branchesStore";
import React, { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    SafeAreaView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Branch = {
    company: string;
    branchCode: string;
    branchName: string;
};


const PRIMARY = "#045B8F";

export default function BranchesScreen() {
    const { branches, loading, loadBranches } = useBranchStore();
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadBranches().catch((err) => console.error(err));
    }, [loadBranches]);

    const handleRefresh = useCallback(async () => {
        try {
            setRefreshing(true);
            await loadBranches();
        } finally {
            setRefreshing(false);
        }
    }, [loadBranches]);

    const renderItem = ({ item }: { item: Branch }) => (
        <TouchableOpacity
            style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 14,
                padding: 16,
                marginHorizontal: 16,
                marginBottom: 12,
                shadowColor: "#000",
                shadowOpacity: 0.04,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 },
                elevation: 2,
            }}
            activeOpacity={0.8}
            onPress={() => {
                console.log("Filial selecionada:", item);
                // aqui depois você faz a seleção e navegação
            }}
        >
            <Text
                style={{
                    fontSize: 15,
                    fontWeight: "600",
                    color: "#111827",
                    marginBottom: 4,
                }}
            >
                {item.branchName.trim()}
            </Text>

            <Text
                style={{
                    fontSize: 12,
                    color: "#4B5563",
                }}
            >
                Empresa:{" "}
                <Text style={{ fontWeight: "500" }}>{item.company.trim()}</Text>
            </Text>

            <Text
                style={{
                    fontSize: 12,
                    color: "#6B7280",
                    marginTop: 2,
                }}
            >
                Código da filial:{" "}
                <Text style={{ fontWeight: "500" }}>{item.branchCode.trim()}</Text>
            </Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F7FA" }}>
            {/* Header */}
            <View
                style={{
                    backgroundColor: PRIMARY,
                    paddingHorizontal: 20,
                    paddingTop: 16,
                    paddingBottom: 20,
                    borderBottomLeftRadius: 18,
                    borderBottomRightRadius: 18,
                }}
            >
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "700",
                        color: "#FFFFFF",
                        marginBottom: 4,
                    }}
                >
                    Selecionar filial
                </Text>
                <Text
                    style={{
                        fontSize: 13,
                        color: "#E5E7EB",
                    }}
                >
                    Escolha a filial que você deseja utilizar no Protheus.
                </Text>
            </View>

            {/* Lista */}
            <View style={{ flex: 1, paddingTop: 12 }}>
                {loading && branches.length === 0 ? (
                    <View
                        style={{
                            flex: 1,
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <ActivityIndicator size="large" color={PRIMARY} />
                        <Text style={{ marginTop: 12, color: "#6B7280", fontSize: 13 }}>
                            Carregando filiais...
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={branches}
                        keyExtractor={(item) =>
                            `${item.company}-${item.branchCode}-${item.branchName}`
                        }
                        renderItem={renderItem}
                        contentContainerStyle={{
                            paddingTop: 4,
                            paddingBottom: 16,
                        }}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={handleRefresh}
                                colors={[PRIMARY]}
                            />
                        }
                        ListEmptyComponent={
                            <View
                                style={{
                                    marginTop: 40,
                                    alignItems: "center",
                                    paddingHorizontal: 24,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 14,
                                        fontWeight: "500",
                                        color: "#374151",
                                        marginBottom: 4,
                                    }}
                                >
                                    Nenhuma filial encontrada
                                </Text>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        color: "#6B7280",
                                        textAlign: "center",
                                    }}
                                >
                                    Verifique se seu usuário possui filiais atribuídas ou tente
                                    atualizar a lista.
                                </Text>
                            </View>
                        }
                    />
                )}
            </View>
        </SafeAreaView>
    );
}
