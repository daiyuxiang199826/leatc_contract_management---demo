import { create } from 'zustand';
import type { ContractExtension } from '../types';
import {
  getContractExtensionList,
  getContractExtensionById,
  createContractExtension,
  updateContractExtension,
  deleteContractExtension,
  submitContractExtension,
} from '../api/contractExtension';

interface ContractExtensionStore {
  contractExtensions: ContractExtension[];
  currentExtension: ContractExtension | null;
  isLoading: boolean;
  error: string | null;
  fetchContractExtensions: () => Promise<void>;
  fetchContractExtensionById: (id: string) => Promise<void>;
  addContractExtension: (data: Partial<ContractExtension>) => Promise<ContractExtension>;
  editContractExtension: (id: string, data: Partial<ContractExtension>) => Promise<void>;
  removeContractExtension: (id: string) => Promise<void>;
  submitExtension: (id: string) => Promise<void>;
  setCurrentExtension: (extension: ContractExtension | null) => void;
}

export const useContractExtensionStore = create<ContractExtensionStore>((set) => ({
  contractExtensions: [],
  currentExtension: null,
  isLoading: false,
  error: null,

  fetchContractExtensions: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await getContractExtensionList();
      set({ contractExtensions: response.data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', isLoading: false });
    }
  },

  fetchContractExtensionById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await getContractExtensionById(id);
      set({ currentExtension: response.data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', isLoading: false });
    }
  },

  addContractExtension: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await createContractExtension(data);
      set((state) => ({ contractExtensions: [response.data, ...state.contractExtensions], isLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', isLoading: false });
      throw error;
    }
  },

  editContractExtension: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await updateContractExtension(id, data);
      set((state) => ({
        contractExtensions: state.contractExtensions.map((c) => (c.id === id ? response.data : c)),
        currentExtension: state.currentExtension?.id === id ? response.data : state.currentExtension,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', isLoading: false });
      throw error;
    }
  },

  removeContractExtension: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await deleteContractExtension(id);
      set((state) => ({
        contractExtensions: state.contractExtensions.filter((c) => c.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', isLoading: false });
    }
  },

  submitExtension: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await submitContractExtension(id);
      set((state) => ({
        contractExtensions: state.contractExtensions.map((c) => (c.id === id ? response.data : c)),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', isLoading: false });
      throw error;
    }
  },

  setCurrentExtension: (extension) => {
    set({ currentExtension: extension });
  },
}));
