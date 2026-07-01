import { create } from 'zustand';
import type { ContractInvoice } from '../types';
import {
  getContractInvoiceList,
  getContractInvoiceById,
  createContractInvoice,
  updateContractInvoice,
  deleteContractInvoice,
  submitContractInvoice,
  approveContractInvoice,
} from '../api/contractInvoice';

interface ContractInvoiceStore {
  invoices: ContractInvoice[];
  currentInvoice: ContractInvoice | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchInvoices: () => Promise<void>;
  fetchInvoiceById: (id: string) => Promise<void>;
  addInvoice: (data: Partial<ContractInvoice>) => Promise<ContractInvoice>;
  editInvoice: (id: string, data: Partial<ContractInvoice>) => Promise<void>;
  removeInvoice: (id: string) => Promise<void>;
  submitInvoice: (id: string) => Promise<void>;
  approveInvoice: (id: string) => Promise<void>;
  setCurrentInvoice: (invoice: ContractInvoice | null) => void;
}

export const useContractInvoiceStore = create<ContractInvoiceStore>((set) => ({
  invoices: [],
  currentInvoice: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchInvoices: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractInvoiceList();
      set({ invoices: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchInvoiceById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractInvoiceById(id);
      set({ currentInvoice: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addInvoice: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createContractInvoice(data);
      set((state) => ({ invoices: [response.data, ...state.invoices], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editInvoice: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateContractInvoice(id, data);
      set((state) => ({
        invoices: state.invoices.map((i) => (i.id === id ? response.data : i)),
        currentInvoice: state.currentInvoice?.id === id ? response.data : state.currentInvoice,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeInvoice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteContractInvoice(id);
      set((state) => ({
        invoices: state.invoices.filter((i) => i.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitInvoice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitContractInvoice(id);
      set((state) => ({
        invoices: state.invoices.map((i) => (i.id === id ? response.data : i)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approveInvoice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveContractInvoice(id);
      set((state) => ({
        invoices: state.invoices.map((i) => (i.id === id ? response.data : i)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentInvoice: (invoice) => {
    set({ currentInvoice: invoice });
  },
}));
