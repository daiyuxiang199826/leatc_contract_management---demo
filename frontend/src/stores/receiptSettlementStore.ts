import { create } from 'zustand';
import type { ReceiptSettlement } from '../types';
import {
  getReceiptSettlementList,
  getReceiptSettlementById,
  createReceiptSettlement,
  updateReceiptSettlement,
  deleteReceiptSettlement,
  submitReceiptSettlement,
  approveReceiptSettlement,
} from '../api/receiptSettlement';

interface ReceiptSettlementStore {
  settlements: ReceiptSettlement[];
  currentSettlement: ReceiptSettlement | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchSettlements: () => Promise<void>;
  fetchSettlementById: (id: string) => Promise<void>;
  addSettlement: (data: Partial<ReceiptSettlement>) => Promise<ReceiptSettlement>;
  editSettlement: (id: string, data: Partial<ReceiptSettlement>) => Promise<void>;
  removeSettlement: (id: string) => Promise<void>;
  submitSettlement: (id: string) => Promise<void>;
  approveSettlement: (id: string) => Promise<void>;
  setCurrentSettlement: (settlement: ReceiptSettlement | null) => void;
}

export const useReceiptSettlementStore = create<ReceiptSettlementStore>((set) => ({
  settlements: [],
  currentSettlement: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  // 获取结算列表
  fetchSettlements: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getReceiptSettlementList();
      set({ settlements: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  // 获取结算详情
  fetchSettlementById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getReceiptSettlementById(id);
      set({ currentSettlement: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  // 创建结算
  addSettlement: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createReceiptSettlement(data);
      set((state) => ({ settlements: [response.data, ...state.settlements], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  // 更新结算
  editSettlement: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateReceiptSettlement(id, data);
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

  // 删除结算
  removeSettlement: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteReceiptSettlement(id);
      set((state) => ({
        settlements: state.settlements.filter((s) => s.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  // 提交审批
  submitSettlement: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitReceiptSettlement(id);
      set((state) => ({
        settlements: state.settlements.map((s) => (s.id === id ? response.data : s)),
        currentSettlement: state.currentSettlement?.id === id ? response.data : state.currentSettlement,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  // 审批通过
  approveSettlement: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveReceiptSettlement(id);
      set((state) => ({
        settlements: state.settlements.map((s) => (s.id === id ? response.data : s)),
        currentSettlement: state.currentSettlement?.id === id ? response.data : state.currentSettlement,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  // 设置当前结算
  setCurrentSettlement: (settlement) => {
    set({ currentSettlement: settlement });
  },
}));