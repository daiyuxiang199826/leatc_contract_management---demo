import { create } from 'zustand';
import type { ReceiptPlan } from '../types';
import {
  getReceiptPlanList,
  getReceiptPlanById,
  createReceiptPlan,
  updateReceiptPlan,
  deleteReceiptPlan,
  submitReceiptPlan,
  approveReceiptPlan,
} from '../api/receiptPlan';

interface ReceiptPlanStore {
  receiptPlans: ReceiptPlan[];
  currentPlan: ReceiptPlan | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchReceiptPlans: () => Promise<void>;
  fetchReceiptPlanById: (id: string) => Promise<void>;
  addReceiptPlan: (data: Partial<ReceiptPlan>) => Promise<ReceiptPlan>;
  editReceiptPlan: (id: string, data: Partial<ReceiptPlan>) => Promise<void>;
  removeReceiptPlan: (id: string) => Promise<void>;
  submitPlan: (id: string) => Promise<void>;
  approvePlan: (id: string) => Promise<void>;
  setCurrentPlan: (plan: ReceiptPlan | null) => void;
}

export const useReceiptPlanStore = create<ReceiptPlanStore>((set) => ({
  receiptPlans: [],
  currentPlan: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchReceiptPlans: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getReceiptPlanList();
      set({ receiptPlans: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchReceiptPlanById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getReceiptPlanById(id);
      set({ currentPlan: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addReceiptPlan: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createReceiptPlan(data);
      set((state) => ({ receiptPlans: [response.data, ...state.receiptPlans], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editReceiptPlan: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateReceiptPlan(id, data);
      set((state) => ({
        receiptPlans: state.receiptPlans.map((p) => (p.id === id ? response.data : p)),
        currentPlan: state.currentPlan?.id === id ? response.data : state.currentPlan,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeReceiptPlan: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteReceiptPlan(id);
      set((state) => ({
        receiptPlans: state.receiptPlans.filter((p) => p.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitPlan: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitReceiptPlan(id);
      set((state) => ({
        receiptPlans: state.receiptPlans.map((p) => (p.id === id ? response.data : p)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approvePlan: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveReceiptPlan(id);
      set((state) => ({
        receiptPlans: state.receiptPlans.map((p) => (p.id === id ? response.data : p)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentPlan: (plan) => {
    set({ currentPlan: plan });
  },
}));
