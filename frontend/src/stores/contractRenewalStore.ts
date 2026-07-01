import { create } from 'zustand';
import type { ContractRenewal } from '../types';
import {
  getContractRenewalList,
  getContractRenewalById,
  createContractRenewal,
  updateContractRenewal,
  deleteContractRenewal,
  submitContractRenewal,
} from '../api/contractRenewal';

interface ContractRenewalStore {
  contractRenewals: ContractRenewal[];
  currentRenewal: ContractRenewal | null;
  isLoading: boolean;
  error: string | null;
  fetchContractRenewals: () => Promise<void>;
  fetchContractRenewalById: (id: string) => Promise<void>;
  addContractRenewal: (data: Partial<ContractRenewal>) => Promise<ContractRenewal>;
  editContractRenewal: (id: string, data: Partial<ContractRenewal>) => Promise<void>;
  removeContractRenewal: (id: string) => Promise<void>;
  submitRenewal: (id: string) => Promise<void>;
  setCurrentRenewal: (renewal: ContractRenewal | null) => void;
}

export const useContractRenewalStore = create<ContractRenewalStore>((set) => ({
  contractRenewals: [],
  currentRenewal: null,
  isLoading: false,
  error: null,

  fetchContractRenewals: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await getContractRenewalList();
      set({ contractRenewals: response.data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', isLoading: false });
    }
  },

  fetchContractRenewalById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await getContractRenewalById(id);
      set({ currentRenewal: response.data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', isLoading: false });
    }
  },

  addContractRenewal: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await createContractRenewal(data);
      set((state) => ({ contractRenewals: [response.data, ...state.contractRenewals], isLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', isLoading: false });
      throw error;
    }
  },

  editContractRenewal: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await updateContractRenewal(id, data);
      set((state) => ({
        contractRenewals: state.contractRenewals.map((c) => (c.id === id ? response.data : c)),
        currentRenewal: state.currentRenewal?.id === id ? response.data : state.currentRenewal,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', isLoading: false });
      throw error;
    }
  },

  removeContractRenewal: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await deleteContractRenewal(id);
      set((state) => ({
        contractRenewals: state.contractRenewals.filter((c) => c.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', isLoading: false });
    }
  },

  submitRenewal: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await submitContractRenewal(id);
      set((state) => ({
        contractRenewals: state.contractRenewals.map((c) => (c.id === id ? response.data : c)),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', isLoading: false });
      throw error;
    }
  },

  setCurrentRenewal: (renewal) => {
    set({ currentRenewal: renewal });
  },
}));
