// src/types/branches.ts
export type RawBranchItem = {
    EnterpriseGroup: string;
    Description: string;
    Code: string;
    Title: string;
};

export type RawBranchesResponse = {
    hasNext: boolean;
    items: RawBranchItem[];
};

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
