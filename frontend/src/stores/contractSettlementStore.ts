import { create } from 'zustand';
import type { ContractSettlement } from '../types';
import {
  getContractSettlementList,
  getContractSettlementById,
  createContractSettlement,
  updateContractSettlement,
  deleteContractSettlement,
  submitContractSettlement,
  approveContractSettlement,
} from '../api/contractSettlement';

interface ContractSettlementStore {
  settlements: ContractSettlement[];
  currentSettlement: ContractSettlement | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchSettlements: () => Promise<void>;
  fetchSettlementById: (id: string) => Promise<void>;
  addSettlement: (data: Partial<ContractSettlement>) => Promise<ContractSettlement>;
  editSettlement: (id: string, data: Partial<ContractSettlement>) => Promise<void>;
  removeSettlement: (id: string) => Promise<void>;
  submitSettlement: (id: string) => Promise<void>;
  approveSettlement: (id: string) => Promise<void>;
  setCurrentSettlement: (settlement: ContractSettlement | null) => void;
}

export const useContractSettlementStore = create<ContractSettlementStore>((set) => ({
  settlements: [],
  currentSettlement: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchSettlements: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractSettlementList();
      set({ settlements: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchSettlementById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractSettlementById(id);
      set({ currentSettlement: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addSettlement: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createContractSettlement(data);
      set((state) => ({ settlements: [response.data, ...state.settlements], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editSettlement: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateContractSettlement(id, data);
      set((state) => ({
        settlements: state.settlements.map((s) => (s.id === id ? response.data : s)),
        currentSettlement: state.currentSettlement?.id === id ? response.data : state.currentSettlement,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeSettlement: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteContractSettlement(id);
      set((state) => ({
        settlements: state.settlements.filter((s) => s.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitSettlement: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitContractSettlement(id);
      set((state) => ({
        settlements: state.settlements.map((s) => (s.id === id ? response.data : s)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approveSettlement: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveContractSettlement(id);
      set((state) => ({
        settlements: state.settlements.map((s) => (s.id === id ? response.data : s)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentSettlement: (settlement) => {
    set({ currentSettlement: settlement });
  },
}));
