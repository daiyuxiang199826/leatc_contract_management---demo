import { create } from 'zustand';
import type { GuaranteeNotice } from '../types';
import * as api from '../api/biddingGuaranteeNotice';

interface BiddingGuaranteeNoticeStore {
  guaranteeNotices: GuaranteeNotice[];
  currentNotice: GuaranteeNotice | null;
  listLoading: boolean;
  detailLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchGuaranteeNotices: () => Promise<void>;
  fetchGuaranteeNoticeById: (id: string) => Promise<void>;
  addGuaranteeNotice: (data: Partial<GuaranteeNotice>) => Promise<GuaranteeNotice>;
  updateGuaranteeNotice: (id: string, data: Partial<GuaranteeNotice>) => Promise<void>;
  removeGuaranteeNotice: (id: string) => Promise<void>;
  submitGuaranteeNotice: (id: string) => Promise<void>;
  approveGuaranteeNotice: (id: string) => Promise<void>;
  rejectGuaranteeNotice: (id: string) => Promise<void>;
  withdrawGuaranteeNotice: (id: string) => Promise<void>;
}

export const useBiddingGuaranteeNoticeStore = create<BiddingGuaranteeNoticeStore>((set) => ({
  guaranteeNotices: [],
  currentNotice: null,
  listLoading: false,
  detailLoading: false,
  mutationLoading: false,
  error: null,

  fetchGuaranteeNotices: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingGuaranteeNoticeList();
      set({ guaranteeNotices: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  fetchGuaranteeNoticeById: async (id: string) => {
    set({ detailLoading: true, error: null });
    try {
      const res = await api.getGuaranteeNoticeById(id);
      set({ currentNotice: res.data, detailLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', detailLoading: false });
    }
  },

  addGuaranteeNotice: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.createGuaranteeNotice(data);
      set((s) => ({ guaranteeNotices: [res.data, ...s.guaranteeNotices], mutationLoading: false }));
      return res.data;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '创建失败', mutationLoading: false });
      throw e;
    }
  },

  updateGuaranteeNotice: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateGuaranteeNotice(id, data);
      set((s) => ({ guaranteeNotices: s.guaranteeNotices.map((d) => (d.id === id ? res.data : d)), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },

  removeGuaranteeNotice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteGuaranteeNotice(id);
      set((s) => ({ guaranteeNotices: s.guaranteeNotices.filter((d) => (d.id !== id)), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '删除失败', mutationLoading: false });
      throw e;
    }
  },

  submitGuaranteeNotice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.submitGuaranteeNotice(id);
      set((s) => ({
        guaranteeNotices: s.guaranteeNotices.map((d) => (d.id === id ? res.data : d)),
        currentNotice: s.currentNotice?.id === id ? res.data : s.currentNotice,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '提交失败', mutationLoading: false });
      throw e;
    }
  },

  approveGuaranteeNotice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.approveGuaranteeNotice(id);
      set((s) => ({
        guaranteeNotices: s.guaranteeNotices.map((d) => (d.id === id ? res.data : d)),
        currentNotice: s.currentNotice?.id === id ? res.data : s.currentNotice,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '审批失败', mutationLoading: false });
      throw e;
    }
  },

  rejectGuaranteeNotice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.rejectGuaranteeNotice(id);
      set((s) => ({
        guaranteeNotices: s.guaranteeNotices.map((d) => (d.id === id ? res.data : d)),
        currentNotice: s.currentNotice?.id === id ? res.data : s.currentNotice,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '驳回失败', mutationLoading: false });
      throw e;
    }
  },

  withdrawGuaranteeNotice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.withdrawGuaranteeNotice(id);
      set((s) => ({
        guaranteeNotices: s.guaranteeNotices.map((d) => (d.id === id ? res.data : d)),
        currentNotice: s.currentNotice?.id === id ? res.data : s.currentNotice,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '撤回失败', mutationLoading: false });
      throw e;
    }
  },
}));
