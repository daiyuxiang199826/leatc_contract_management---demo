import { create } from 'zustand';
import type { BiddingRegistration } from '../types';
import * as api from '../api/biddingRegistration';

interface BiddingRegistrationStore {
  registrations: BiddingRegistration[];
  currentRegistration: BiddingRegistration | null;
  listLoading: boolean;
  detailLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchRegistrations: () => Promise<void>;
  fetchRegistrationById: (id: string) => Promise<void>;
  addRegistration: (data: Partial<BiddingRegistration>) => Promise<BiddingRegistration>;
  updateRegistration: (id: string, data: Partial<BiddingRegistration>) => Promise<void>;
  removeRegistration: (id: string) => Promise<void>;
  submitRegistration: (id: string) => Promise<void>;
  approveRegistration: (id: string) => Promise<void>;
  rejectRegistration: (id: string) => Promise<void>;
  withdrawRegistration: (id: string) => Promise<void>;
}

export const useBiddingRegistrationStore = create<BiddingRegistrationStore>((set) => ({
  registrations: [],
  currentRegistration: null,
  listLoading: false,
  detailLoading: false,
  mutationLoading: false,
  error: null,

  fetchRegistrations: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingRegistrationList();
      set({ registrations: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  fetchRegistrationById: async (id: string) => {
    set({ detailLoading: true, error: null });
    try {
      const res = await api.getBiddingRegistrationDetail(id);
      set({ currentRegistration: res.data, detailLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', detailLoading: false });
    }
  },

  addRegistration: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.createBiddingRegistration(data);
      set((s) => ({ registrations: [res.data, ...s.registrations], mutationLoading: false }));
      return res.data;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '创建失败', mutationLoading: false });
      throw e;
    }
  },

  updateRegistration: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateBiddingRegistration(id, data);
      set((s) => ({ registrations: s.registrations.map((d) => (d.id === id ? res.data : d)), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },

  removeRegistration: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteBiddingRegistration(id);
      set((s) => ({ registrations: s.registrations.filter((d) => d.id !== id), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '删除失败', mutationLoading: false });
      throw e;
    }
  },

  submitRegistration: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.submitBiddingRegistration(id);
      set((s) => ({
        registrations: s.registrations.map((d) => (d.id === id ? res.data : d)),
        currentRegistration: s.currentRegistration?.id === id ? res.data : s.currentRegistration,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '提交失败', mutationLoading: false });
      throw e;
    }
  },

  approveRegistration: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.approveBiddingRegistration(id);
      set((s) => ({
        registrations: s.registrations.map((d) => (d.id === id ? res.data : d)),
        currentRegistration: s.currentRegistration?.id === id ? res.data : s.currentRegistration,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '审批失败', mutationLoading: false });
      throw e;
    }
  },

  rejectRegistration: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.rejectBiddingRegistration(id);
      set((s) => ({
        registrations: s.registrations.map((d) => (d.id === id ? res.data : d)),
        currentRegistration: s.currentRegistration?.id === id ? res.data : s.currentRegistration,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '驳回失败', mutationLoading: false });
      throw e;
    }
  },

  withdrawRegistration: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.withdrawBiddingRegistration(id);
      set((s) => ({
        registrations: s.registrations.map((d) => (d.id === id ? res.data : d)),
        currentRegistration: s.currentRegistration?.id === id ? res.data : s.currentRegistration,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '撤回失败', mutationLoading: false });
      throw e;
    }
  },
}));
