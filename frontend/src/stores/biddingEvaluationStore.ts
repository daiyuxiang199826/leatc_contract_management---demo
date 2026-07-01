import { create } from 'zustand';
import type { BiddingEvaluation } from '../types';
import * as api from '../api/biddingEvaluation';

interface BiddingEvaluationStore {
  evaluations: BiddingEvaluation[];
  currentEvaluation: BiddingEvaluation | null; // 当前详情页数据
  listLoading: boolean;      // 列表加载状态
  mutationLoading: boolean;  // 增删改操作状态
  detailLoading: boolean;    // 详情加载状态
  error: string | null;
  fetchEvaluations: () => Promise<void>;
  fetchEvaluationById: (id: string) => Promise<void>;
  addEvaluation: (data: Partial<BiddingEvaluation>) => Promise<BiddingEvaluation>;
  updateEvaluation: (id: string, data: Partial<BiddingEvaluation>) => Promise<void>;
  removeEvaluation: (id: string) => Promise<void>;
  submitEvaluation: (id: string) => Promise<void>;
  approveEvaluation: (id: string) => Promise<void>;
  rejectEvaluation: (id: string) => Promise<void>;
  withdrawEvaluation: (id: string) => Promise<void>;
  clearCurrentEvaluation: () => void;
}

export const useBiddingEvaluationStore = create<BiddingEvaluationStore>((set) => ({
  evaluations: [],
  currentEvaluation: null,
  listLoading: false,
  mutationLoading: false,
  detailLoading: false,
  error: null,

  fetchEvaluations: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingEvaluationList();
      set({ evaluations: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  fetchEvaluationById: async (id: string) => {
    set({ detailLoading: true, error: null });
    try {
      const res = await api.getBiddingEvaluationDetail(id);
      set({ currentEvaluation: res.data, detailLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', detailLoading: false });
    }
  },

  addEvaluation: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.createBiddingEvaluation(data);
      set((s) => ({ evaluations: [res.data, ...s.evaluations], mutationLoading: false }));
      return res.data;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '创建失败', mutationLoading: false });
      throw e;
    }
  },

  updateEvaluation: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateBiddingEvaluation(id, data);
      set((s) => ({
        evaluations: s.evaluations.map((d) => (d.id === id ? res.data : d)),
        currentEvaluation: s.currentEvaluation?.id === id ? res.data : s.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },

  removeEvaluation: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteBiddingEvaluation(id);
      set((s) => ({ evaluations: s.evaluations.filter((d) => d.id !== id), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '删除失败', mutationLoading: false });
      throw e;
    }
  },

  submitEvaluation: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.submitBiddingEvaluation(id);
      set((s) => ({
        evaluations: s.evaluations.map((d) => (d.id === id ? res.data : d)),
        currentEvaluation: s.currentEvaluation?.id === id ? res.data : s.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '提交失败', mutationLoading: false });
      throw e;
    }
  },

  approveEvaluation: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.approveBiddingEvaluation(id);
      set((s) => ({
        evaluations: s.evaluations.map((d) => (d.id === id ? res.data : d)),
        currentEvaluation: s.currentEvaluation?.id === id ? res.data : s.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '审批失败', mutationLoading: false });
      throw e;
    }
  },

  rejectEvaluation: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.rejectBiddingEvaluation(id);
      set((s) => ({
        evaluations: s.evaluations.map((d) => (d.id === id ? res.data : d)),
        currentEvaluation: s.currentEvaluation?.id === id ? res.data : s.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '驳回失败', mutationLoading: false });
      throw e;
    }
  },

  withdrawEvaluation: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.withdrawBiddingEvaluation(id);
      set((s) => ({
        evaluations: s.evaluations.map((d) => (d.id === id ? res.data : d)),
        currentEvaluation: s.currentEvaluation?.id === id ? res.data : s.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '撤回失败', mutationLoading: false });
      throw e;
    }
  },

  clearCurrentEvaluation: () => {
    set({ currentEvaluation: null });
  },
}));
