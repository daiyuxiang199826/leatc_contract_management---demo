import { create } from 'zustand';
import type { BiddingDocument } from '../types';
import * as api from '../api/biddingDocument';

interface BiddingDocumentStore {
  documents: BiddingDocument[];
  currentDocument: BiddingDocument | null;  // 当前详情页数据
  listLoading: boolean;      // 列表加载状态
  mutationLoading: boolean;  // 增删改操作状态
  detailLoading: boolean;    // 详情加载状态
  error: string | null;
  fetchDocuments: () => Promise<void>;
  fetchDocumentById: (id: string) => Promise<void>;
  addDocument: (data: Partial<BiddingDocument>) => Promise<BiddingDocument>;
  updateDocument: (id: string, data: Partial<BiddingDocument>) => Promise<void>;
  removeDocument: (id: string) => Promise<void>;
  submitDocument: (id: string) => Promise<void>;
  approveDocument: (id: string) => Promise<void>;
  rejectDocument: (id: string) => Promise<void>;
  withdrawDocument: (id: string) => Promise<void>;
  clearCurrentDocument: () => void;
}

export const useBiddingDocumentStore = create<BiddingDocumentStore>((set) => ({
  documents: [],
  currentDocument: null,
  listLoading: false,
  mutationLoading: false,
  detailLoading: false,
  error: null,

  fetchDocuments: async () => {
    set({ listLoading: true, error: null });
    try {
      const res = await api.getBiddingDocumentList();
      set({ documents: res.data, listLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', listLoading: false });
    }
  },

  fetchDocumentById: async (id: string) => {
    set({ detailLoading: true, error: null });
    try {
      const res = await api.getBiddingDocumentDetail(id);
      set({ currentDocument: res.data, detailLoading: false });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '请求失败', detailLoading: false });
    }
  },

  addDocument: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.createBiddingDocument(data);
      set((s) => ({ documents: [res.data, ...s.documents], mutationLoading: false }));
      return res.data;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '创建失败', mutationLoading: false });
      throw e;
    }
  },

  updateDocument: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.updateBiddingDocument(id, data);
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? res.data : d)),
        currentDocument: s.currentDocument?.id === id ? res.data : s.currentDocument,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '更新失败', mutationLoading: false });
      throw e;
    }
  },

  removeDocument: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteBiddingDocument(id);
      set((s) => ({ documents: s.documents.filter((d) => d.id !== id), mutationLoading: false }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '删除失败', mutationLoading: false });
      throw e;
    }
  },

  submitDocument: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.submitBiddingDocument(id);
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? res.data : d)),
        currentDocument: s.currentDocument?.id === id ? res.data : s.currentDocument,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '提交失败', mutationLoading: false });
      throw e;
    }
  },

  approveDocument: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.approveBiddingDocument(id);
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? res.data : d)),
        currentDocument: s.currentDocument?.id === id ? res.data : s.currentDocument,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '审批失败', mutationLoading: false });
      throw e;
    }
  },

  rejectDocument: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.rejectBiddingDocument(id);
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? res.data : d)),
        currentDocument: s.currentDocument?.id === id ? res.data : s.currentDocument,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '驳回失败', mutationLoading: false });
      throw e;
    }
  },

  withdrawDocument: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const res = await api.withdrawBiddingDocument(id);
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? res.data : d)),
        currentDocument: s.currentDocument?.id === id ? res.data : s.currentDocument,
        mutationLoading: false,
      }));
    } catch (e) {
      set({ error: e instanceof Error ? e.message : '撤回失败', mutationLoading: false });
      throw e;
    }
  },

  clearCurrentDocument: () => {
    set({ currentDocument: null });
  },
}));