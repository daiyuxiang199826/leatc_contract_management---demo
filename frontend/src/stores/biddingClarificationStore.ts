import { create } from 'zustand';
import type { BiddingClarification } from '../types';
import * as api from '../api/biddingClarification';

interface BiddingClarificationStore {
  clarifications: BiddingClarification[];
  currentClarification: BiddingClarification | null;  // 当前详情页数据
  listLoading: boolean;      // 列表加载状态
  mutationLoading: boolean;  // 增删改操作状态
  detailLoading: boolean;    // 详情加载状态
  error: string | null;
  fetchClarifications: () => Promise<void>;
  fetchClarificationById: (id: string) => Promise<void>;
  addClarification: (data: Partial<BiddingClarification>) => Promise<BiddingClarification>;
  updateClarification: (id: string, data: Partial<BiddingClarification>) => Promise<void>;
  removeClarification: (id: string) => Promise<void>;
  submitClarification: (id: string) => Promise<void>;
  approveClarification: (id: string) => Promise<void>;
  rejectClarification: (id: string) => Promise<void>;
  withdrawClarification: (id: string) => Promise<void>;
  clearCurrentClarification: () => void;
}

export const useBiddingClarificationStore = create<BiddingClarificationStore>((set) => ({
  clarifications: [],
  currentClarification: null,
  listLoading: false,
  mutationLoading: false,
  detailLoading: false,
  error: null,

  fetchClarifications: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingClarificationList();
      set({ clarifications: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  fetchClarificationById: async (id: string) => {
    set({ detailLoading: true, error: null });
    try {
      const res = await api.getBiddingClarificationDetail(id);
      set({ currentClarification: res.data, detailLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', detailLoading: false });
    }
  },

  addClarification: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.createBiddingClarification(data);
      set((s) => ({ clarifications: [res.data, ...s.clarifications], mutationLoading: false }));
      return res.data;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '创建失败', mutationLoading: false });
      throw e;
    }
  },

  updateClarification: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateBiddingClarification(id, data);
      set((s) => ({
        clarifications: s.clarifications.map((d) => (d.id === id ? res.data : d)),
        currentClarification: s.currentClarification?.id === id ? res.data : s.currentClarification,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },

  removeClarification: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteBiddingClarification(id);
      set((s) => ({ clarifications: s.clarifications.filter((d) => (d.id !== id)), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '删除失败', mutationLoading: false });
      throw e;
    }
  },

  submitClarification: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.submitBiddingClarification(id);
      set((s) => ({
        clarifications: s.clarifications.map((d) => (d.id === id ? res.data : d)),
        currentClarification: s.currentClarification?.id === id ? res.data : s.currentClarification,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '提交失败', mutationLoading: false });
      throw e;
    }
  },

  approveClarification: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.approveBiddingClarification(id);
      set((s) => ({
        clarifications: s.clarifications.map((d) => (d.id === id ? res.data : d)),
        currentClarification: s.currentClarification?.id === id ? res.data : s.currentClarification,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '审批失败', mutationLoading: false });
      throw e;
    }
  },

  rejectClarification: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.rejectBiddingClarification(id);
      set((s) => ({
        clarifications: s.clarifications.map((d) => (d.id === id ? res.data : d)),
        currentClarification: s.currentClarification?.id === id ? res.data : s.currentClarification,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '驳回失败', mutationLoading: false });
      throw e;
    }
  },

  withdrawClarification: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.withdrawBiddingClarification(id);
      set((s) => ({
        clarifications: s.clarifications.map((d) => (d.id === id ? res.data : d)),
        currentClarification: s.currentClarification?.id === id ? res.data : s.currentClarification,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '撤回失败', mutationLoading: false });
      throw e;
    }
  },

  clearCurrentClarification: () => {
    set({ currentClarification: null });
  },
}));
