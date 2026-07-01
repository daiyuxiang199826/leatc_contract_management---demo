import { create } from 'zustand';
import type { ContractStatusAdjust } from '../types';
import {
  getContractStatusAdjustList,
  getContractStatusAdjustById,
  createContractStatusAdjust,
  updateContractStatusAdjust,
  deleteContractStatusAdjust,
  submitContractStatusAdjust,
} from '../api/contractStatusAdjust';

interface ContractStatusAdjustStore {
  contractStatusAdjusts: ContractStatusAdjust[];
  currentAdjust: ContractStatusAdjust | null;
  isLoading: boolean;
  error: string | null;
  fetchContractStatusAdjusts: () => Promise<void>;
  fetchContractStatusAdjustById: (id: string) => Promise<void>;
  addContractStatusAdjust: (data: Partial<ContractStatusAdjust>) => Promise<ContractStatusAdjust>;
  editContractStatusAdjust: (id: string, data: Partial<ContractStatusAdjust>) => Promise<void>;
  removeContractStatusAdjust: (id: string) => Promise<void>;
  submitAdjust: (id: string) => Promise<void>;
  setCurrentAdjust: (adjust: ContractStatusAdjust | null) => void;
}

export const useContractStatusAdjustStore = create<ContractStatusAdjustStore>((set) => ({
  contractStatusAdjusts: [],
  currentAdjust: null,
  isLoading: false,
  error: null,

  fetchContractStatusAdjusts: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await getContractStatusAdjustList();
      set({ contractStatusAdjusts: response.data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', isLoading: false });
    }
  },

  fetchContractStatusAdjustById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await getContractStatusAdjustById(id);
      set({ currentAdjust: response.data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', isLoading: false });
    }
  },

  addContractStatusAdjust: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await createContractStatusAdjust(data);
      set((state) => ({ contractStatusAdjusts: [response.data, ...state.contractStatusAdjusts], isLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', isLoading: false });
      throw error;
    }
  },

  editContractStatusAdjust: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await updateContractStatusAdjust(id, data);
      set((state) => ({
        contractStatusAdjusts: state.contractStatusAdjusts.map((c) => (c.id === id ? response.data : c)),
        currentAdjust: state.currentAdjust?.id === id ? response.data : state.currentAdjust,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', isLoading: false });
      throw error;
    }
  },

  removeContractStatusAdjust: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await deleteContractStatusAdjust(id);
      set((state) => ({
        contractStatusAdjusts: state.contractStatusAdjusts.filter((c) => c.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', isLoading: false });
    }
  },

  submitAdjust: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await submitContractStatusAdjust(id);
      set((state) => ({
        contractStatusAdjusts: state.contractStatusAdjusts.map((c) => (c.id === id ? response.data : c)),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', isLoading: false });
      throw error;
    }
  },

  setCurrentAdjust: (adjust) => {
    set({ currentAdjust: adjust });
  },
}));
