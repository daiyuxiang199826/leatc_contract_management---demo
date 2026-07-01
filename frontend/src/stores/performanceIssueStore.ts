import { create } from 'zustand';
import type { PerformanceIssue } from '../types';
import {
  getIssueList,
  getIssueDetail,
  createIssue,
  updateIssue,
  deleteIssue,
} from '../api/performanceIssue';

interface PerformanceIssueStore {
  issueList: PerformanceIssue[];
  currentIssue: PerformanceIssue | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchIssueList: () => Promise<void>;
  fetchIssueDetail: (id: string) => Promise<void>;
  addIssue: (data: Omit<PerformanceIssue, 'id' | 'issueNo' | 'status' | 'createdAt' | 'updatedAt'>) => Promise<PerformanceIssue>;
  editIssue: (id: string, data: Partial<PerformanceIssue>) => Promise<void>;
  removeIssue: (id: string) => Promise<void>;
  setCurrentIssue: (issue: PerformanceIssue | null) => void;
}

export const usePerformanceIssueStore = create<PerformanceIssueStore>((set) => ({
  issueList: [],
  currentIssue: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchIssueList: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getIssueList();
      set({ issueList: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchIssueDetail: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getIssueDetail(id);
      set({ currentIssue: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addIssue: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createIssue(data);
      set((state) => ({
        issueList: [response.data, ...state.issueList],
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editIssue: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateIssue(id, data);
      set((state) => ({
        issueList: state.issueList.map((i) => (i.id === id ? response.data : i)),
        currentIssue: state.currentIssue?.id === id ? response.data : state.currentIssue,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeIssue: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteIssue(id);
      set((state) => ({
        issueList: state.issueList.filter((i) => i.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentIssue: (issue) => {
    set({ currentIssue: issue });
  },
}));