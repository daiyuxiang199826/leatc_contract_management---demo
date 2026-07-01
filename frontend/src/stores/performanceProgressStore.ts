import { create } from 'zustand';
import type { PerformanceProgress, Milestone } from '../types';
import {
  getProgressList,
  getProgressDetail,
  updateMilestone,
  addMilestone,
  deleteMilestone,
} from '../api/performanceProgress';

interface PerformanceProgressStore {
  progressList: PerformanceProgress[];
  currentProgress: PerformanceProgress | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchProgressList: () => Promise<void>;
  fetchProgressDetail: (id: string) => Promise<void>;
  updateMilestoneNode: (progressId: string, milestoneId: string, data: Partial<Milestone>) => Promise<Milestone>;
  addMilestoneNode: (progressId: string, milestone: Omit<Milestone, 'id' | 'sequence'>) => Promise<Milestone>;
  deleteMilestoneNode: (progressId: string, milestoneId: string) => Promise<void>;
  setCurrentProgress: (progress: PerformanceProgress | null) => void;
}

export const usePerformanceProgressStore = create<PerformanceProgressStore>((set) => ({
  progressList: [],
  currentProgress: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchProgressList: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getProgressList();
      set({ progressList: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchProgressDetail: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getProgressDetail(id);
      set({ currentProgress: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  updateMilestoneNode: async (progressId, milestoneId, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateMilestone(progressId, milestoneId, data);
      // 更新列表中的进度数据
      set((state) => ({
        progressList: state.progressList.map((p) =>
          p.id === progressId
            ? {
                ...p,
                milestones: p.milestones.map((m) => (m.id === milestoneId ? response.data : m)),
                progress: response.data.status === 'completed'
                  ? p.milestones.filter((m) => m.status === 'completed').reduce((sum, m) => sum + m.weight, 0)
                  : p.progress,
                milestoneCompleted: p.milestones.filter((m) => m.status === 'completed').length,
              }
            : p
        ),
        currentProgress:
          state.currentProgress?.id === progressId
            ? {
                ...state.currentProgress,
                milestones: state.currentProgress.milestones.map((m) =>
                  m.id === milestoneId ? response.data : m
                ),
              }
            : state.currentProgress,
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新里程碑失败', mutationLoading: false });
      throw error;
    }
  },

  addMilestoneNode: async (progressId, milestone) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await addMilestone(progressId, milestone);
      // 更新列表和详情中的里程碑数据
      set((state) => ({
        progressList: state.progressList.map((p) =>
          p.id === progressId
            ? { ...p, milestones: [...p.milestones, response.data], milestoneTotal: p.milestones.length + 1 }
            : p
        ),
        currentProgress:
          state.currentProgress?.id === progressId
            ? {
                ...state.currentProgress,
                milestones: [...state.currentProgress.milestones, response.data],
                milestoneTotal: state.currentProgress.milestones.length + 1,
              }
            : state.currentProgress,
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '添加里程碑失败', mutationLoading: false });
      throw error;
    }
  },

  deleteMilestoneNode: async (progressId, milestoneId) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteMilestone(progressId, milestoneId);
      // 更新列表和详情中的里程碑数据
      set((state) => ({
        progressList: state.progressList.map((p) =>
          p.id === progressId
            ? {
                ...p,
                milestones: p.milestones.filter((m) => m.id !== milestoneId),
                milestoneTotal: p.milestones.length - 1,
              }
            : p
        ),
        currentProgress:
          state.currentProgress?.id === progressId
            ? {
                ...state.currentProgress,
                milestones: state.currentProgress.milestones.filter((m) => m.id !== milestoneId),
                milestoneTotal: state.currentProgress.milestones.length - 1,
              }
            : state.currentProgress,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除里程碑失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentProgress: (progress) => {
    set({ currentProgress: progress });
  },
}));