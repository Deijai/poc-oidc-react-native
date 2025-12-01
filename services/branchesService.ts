// src/services/branchesService.ts
import axios from "axios";
import { api } from "./api";

export type BranchItem = {
    company: string;
    branchCode: string;
    branchName: string;
    enterpriseGroup: string;
    nameCompany: string;
};

export type BranchesResponse = {
    hasNext: boolean;
    establishmentItems: BranchItem[];
};

type RawBranchItem = {
    EnterpriseGroup: string;
    Description: string;
    Code: string;
    Title: string;
};

type RawBranchesResponse = {
    hasNext: boolean;
    items: RawBranchItem[];
};

export async function fetchBranches(): Promise<BranchesResponse> {
    try {
        console.log("🔄 Buscando filiais...");

        const response = await api.get<RawBranchesResponse>(
            "api/framework/environment/v1/branches"
        );

        console.log("✅ Filiais recebidas:", response.data);

        const raw = response.data;

        const result: BranchesResponse = {
            hasNext: raw.hasNext ?? false,
            establishmentItems: [],
        };

        raw.items.forEach((item) => {
            result.establishmentItems.push({
                company: item.EnterpriseGroup.trim(),
                branchName: item.Description.trim(),
                branchCode: item.Code.trim(),
                enterpriseGroup: `${item.EnterpriseGroup.trim()} -`,
                nameCompany: item.Title.trim(),
            });
        });

        return result;
    } catch (error) {
        console.error("❌ Erro ao buscar filiais:", error);
        if (axios.isAxiosError(error)) {
            console.error("📍 Status:", error.response?.status);
            console.error("📍 Dados:", error.response?.data);
        }
        throw error;
    }
}
