import { create } from 'zustand';
import type { AwardNotice } from '../types';
import * as api from '../api/biddingAwardNotice';

interface BiddingAwardNoticeStore {
  awardNotices: AwardNotice[];
  currentAwardNotice: AwardNotice | null;
  listLoading: boolean;
  mutationLoading: boolean;
  detailLoading: boolean;
  error: string | null;
  fetchBiddingAwardNotices: () => Promise<void>;
  fetchAwardNoticeById: (id: string) => Promise<void>;
  addBiddingAwardNotice: (data: Partial<AwardNotice>) => Promise<AwardNotice>;
  updateBiddingAwardNotice: (id: string, data: Partial<AwardNotice>) => Promise<void>;
  removeBiddingAwardNotice: (id: string) => Promise<void>;
}

export const useBiddingAwardNoticeStore = create<BiddingAwardNoticeStore>((set) => ({
  awardNotices: [],
  currentAwardNotice: null,
  listLoading: false,
  mutationLoading: false,
  detailLoading: false,
  error: null,

  fetchBiddingAwardNotices: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingAwardNoticeList();
      set({ awardNotices: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  fetchAwardNoticeById: async (id: string) => {
    set({ detailLoading: true, error: null });
    try {
      const res = await api.getBiddingAwardNoticeById(id);
      set({ currentAwardNotice: res.data, detailLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', detailLoading: false });
    }
  },

  addBiddingAwardNotice: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.createBiddingAwardNotice(data);
      set((s) => ({ awardNotices: [res.data, ...s.awardNotices], mutationLoading: false }));
      return res.data;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '创建失败', mutationLoading: false });
      throw e;
    }
  },

  updateBiddingAwardNotice: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateBiddingAwardNotice(id, data);
      set((s) => ({ awardNotices: s.awardNotices.map((d) => (d.id === id ? res.data : d)), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },

  removeBiddingAwardNotice: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteBiddingAwardNotice(id);
      set((s) => ({ awardNotices: s.awardNotices.filter((d) => d.id !== id), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '删除失败', mutationLoading: false });
      throw e;
    }
  },
}));
