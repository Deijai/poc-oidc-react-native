// store/branchStore.ts
import { api } from "@/services/api";
import { create } from "zustand";

type Branch = {
    company: string;
    branchCode: string;
    branchName: string;
};

interface BranchState {
    branches: Branch[];
    loading: boolean;
    loadBranches: () => Promise<void>;
}

export const useBranchStore = create<BranchState>((set) => ({
    branches: [],
    loading: false,

    loadBranches: async () => {
        set({ loading: true });

        const response = await api.get("api/framework/environment/v1/branches");

        const items = response.data.items.map((b: any) => ({
            company: b.EnterpriseGroup.trim(),
            branchCode: b.Code.trim(),
            branchName: b.Description.trim(),
        }));

        set({ branches: items, loading: false });
    },
}));
