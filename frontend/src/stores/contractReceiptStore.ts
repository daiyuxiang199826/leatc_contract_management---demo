import { create } from 'zustand';
import type { ContractReceipt } from '../types';
import {
  getContractReceiptList,
  getContractReceiptById,
  createContractReceipt,
  updateContractReceipt,
  deleteContractReceipt,
  submitContractReceipt,
  approveContractReceipt,
} from '../api/contractReceipt';

interface ContractReceiptStore {
  receipts: ContractReceipt[];
  currentReceipt: ContractReceipt | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchReceipts: () => Promise<void>;
  fetchReceiptById: (id: string) => Promise<void>;
  addReceipt: (data: Partial<ContractReceipt>) => Promise<ContractReceipt>;
  editReceipt: (id: string, data: Partial<ContractReceipt>) => Promise<void>;
  removeReceipt: (id: string) => Promise<void>;
  submitReceipt: (id: string) => Promise<void>;
  approveReceipt: (id: string) => Promise<void>;
  setCurrentReceipt: (receipt: ContractReceipt | null) => void;
}

export const useContractReceiptStore = create<ContractReceiptStore>((set) => ({
  receipts: [],
  currentReceipt: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchReceipts: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractReceiptList();
      set({ receipts: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchReceiptById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractReceiptById(id);
      set({ currentReceipt: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addReceipt: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createContractReceipt(data);
      set((state) => ({ receipts: [response.data, ...state.receipts], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editReceipt: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateContractReceipt(id, data);
      set((state) => ({
        receipts: state.receipts.map((r) => (r.id === id ? response.data : r)),
        currentReceipt: state.currentReceipt?.id === id ? response.data : state.currentReceipt,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeReceipt: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteContractReceipt(id);
      set((state) => ({
        receipts: state.receipts.filter((r) => r.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitReceipt: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitContractReceipt(id);
      set((state) => ({
        receipts: state.receipts.map((r) => (r.id === id ? response.data : r)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approveReceipt: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveContractReceipt(id);
      set((state) => ({
        receipts: state.receipts.map((r) => (r.id === id ? response.data : r)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentReceipt: (receipt) => {
    set({ currentReceipt: receipt });
  },
}));
