import { create } from 'zustand';
import type { DepositRefund } from '../types';
import * as api from '../api/biddingDepositRefund';

interface BiddingDepositRefundStore {
  biddingDepositRefunds: DepositRefund[];
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchBiddingDepositRefunds: () => Promise<void>;
  updateBiddingDepositRefund: (id: string, data: Partial<DepositRefund>) => Promise<void>;
}

export const useBiddingDepositRefundStore = create<BiddingDepositRefundStore>((set) => ({
  biddingDepositRefunds: [],
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchBiddingDepositRefunds: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingDepositRefundList();
      set({ biddingDepositRefunds: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  updateBiddingDepositRefund: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateBiddingDepositRefund(id, data);
      set((s) => ({ biddingDepositRefunds: s.biddingDepositRefunds.map((d) => (d.id === id ? res.data : d)), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },
}));
