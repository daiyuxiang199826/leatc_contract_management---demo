import { create } from 'zustand';
import type { PerformanceEvaluation } from '../types';
import {
  getEvaluationList,
  getEvaluationDetail,
  createEvaluation,
  updateEvaluation,
  deleteEvaluation,
  submitEvaluation,
  approveEvaluation,
} from '../api/performanceEvaluation';

interface PerformanceEvaluationStore {
  evaluationList: PerformanceEvaluation[];
  currentEvaluation: PerformanceEvaluation | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchEvaluationList: () => Promise<void>;
  fetchEvaluationDetail: (id: string) => Promise<void>;
  addEvaluation: (data: Omit<PerformanceEvaluation, 'id' | 'evaluationNo' | 'overallScore' | 'evaluationResult' | 'createdAt' | 'updatedAt'>) => Promise<PerformanceEvaluation>;
  editEvaluation: (id: string, data: Partial<PerformanceEvaluation>) => Promise<void>;
  removeEvaluation: (id: string) => Promise<void>;
  submitEvaluationAction: (id: string) => Promise<void>;
  approveEvaluationAction: (id: string) => Promise<void>;
  setCurrentEvaluation: (evaluation: PerformanceEvaluation | null) => void;
}

export const usePerformanceEvaluationStore = create<PerformanceEvaluationStore>((set) => ({
  evaluationList: [],
  currentEvaluation: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchEvaluationList: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getEvaluationList();
      set({ evaluationList: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchEvaluationDetail: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getEvaluationDetail(id);
      set({ currentEvaluation: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addEvaluation: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createEvaluation(data);
      set((state) => ({
        evaluationList: [response.data, ...state.evaluationList],
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editEvaluation: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateEvaluation(id, data);
      set((state) => ({
        evaluationList: state.evaluationList.map((e) => (e.id === id ? response.data : e)),
        currentEvaluation: state.currentEvaluation?.id === id ? response.data : state.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeEvaluation: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteEvaluation(id);
      set((state) => ({
        evaluationList: state.evaluationList.filter((e) => e.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
      throw error;
    }
  },

  submitEvaluationAction: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitEvaluation(id);
      set((state) => ({
        evaluationList: state.evaluationList.map((e) => (e.id === id ? response.data : e)),
        currentEvaluation: state.currentEvaluation?.id === id ? response.data : state.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approveEvaluationAction: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveEvaluation(id);
      set((state) => ({
        evaluationList: state.evaluationList.map((e) => (e.id === id ? response.data : e)),
        currentEvaluation: state.currentEvaluation?.id === id ? response.data : state.currentEvaluation,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentEvaluation: (evaluation) => {
    set({ currentEvaluation: evaluation });
  },
}));