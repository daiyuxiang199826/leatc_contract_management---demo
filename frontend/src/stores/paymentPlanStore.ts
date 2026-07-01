import { create } from 'zustand';
import type { PaymentPlan } from '../types';
import {
  getPaymentPlanList,
  getPaymentPlanById,
  createPaymentPlan,
  updatePaymentPlan,
  deletePaymentPlan,
  submitPaymentPlan,
  approvePaymentPlan,
} from '../api/paymentPlan';

interface PaymentPlanStore {
  paymentPlans: PaymentPlan[];
  currentPlan: PaymentPlan | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchPaymentPlans: () => Promise<void>;
  fetchPaymentPlanById: (id: string) => Promise<void>;
  addPaymentPlan: (data: Partial<PaymentPlan>) => Promise<PaymentPlan>;
  editPaymentPlan: (id: string, data: Partial<PaymentPlan>) => Promise<void>;
  removePaymentPlan: (id: string) => Promise<void>;
  submitPlan: (id: string) => Promise<void>;
  approvePlan: (id: string) => Promise<void>;
  setCurrentPlan: (plan: PaymentPlan | null) => void;
}

export const usePaymentPlanStore = create<PaymentPlanStore>((set) => ({
  paymentPlans: [],
  currentPlan: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchPaymentPlans: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getPaymentPlanList();
      set({ paymentPlans: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchPaymentPlanById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getPaymentPlanById(id);
      set({ currentPlan: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addPaymentPlan: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createPaymentPlan(data);
      set((state) => ({ paymentPlans: [response.data, ...state.paymentPlans], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editPaymentPlan: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updatePaymentPlan(id, data);
      set((state) => ({
        paymentPlans: state.paymentPlans.map((p) => (p.id === id ? response.data : p)),
        currentPlan: state.currentPlan?.id === id ? response.data : state.currentPlan,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removePaymentPlan: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deletePaymentPlan(id);
      set((state) => ({
        paymentPlans: state.paymentPlans.filter((p) => p.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitPlan: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitPaymentPlan(id);
      set((state) => ({
        paymentPlans: state.paymentPlans.map((p) => (p.id === id ? response.data : p)),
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
      const response = await approvePaymentPlan(id);
      set((state) => ({
        paymentPlans: state.paymentPlans.map((p) => (p.id === id ? response.data : p)),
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
