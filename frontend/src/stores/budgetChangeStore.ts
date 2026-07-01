import { create } from 'zustand';
import type { BudgetChange } from '../types';
import {
  getBudgetChangeList,
  getBudgetChangeById,
  createBudgetChange,
  updateBudgetChange,
  deleteBudgetChange,
  submitBudgetChange,
} from '../api/budgetChange';

interface BudgetChangeStore {
  budgetChanges: BudgetChange[];
  currentBudgetChange: BudgetChange | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchBudgetChanges: () => Promise<void>;
  fetchBudgetChangeById: (id: string) => Promise<void>;
  addBudgetChange: (data: Partial<BudgetChange>) => Promise<BudgetChange>;
  editBudgetChange: (id: string, data: Partial<BudgetChange>) => Promise<void>;
  removeBudgetChange: (id: string) => Promise<void>;
  submitBudgetChange: (id: string) => Promise<void>;
  setCurrentBudgetChange: (change: BudgetChange | null) => void;
}

export const useBudgetChangeStore = create<BudgetChangeStore>((set) => ({
  budgetChanges: [],
  currentBudgetChange: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchBudgetChanges: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getBudgetChangeList();
      set({ budgetChanges: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchBudgetChangeById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getBudgetChangeById(id);
      set({ currentBudgetChange: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addBudgetChange: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createBudgetChange(data);
      set((state) => ({ budgetChanges: [response.data, ...state.budgetChanges], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editBudgetChange: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateBudgetChange(id, data);
      set((state) => ({
        budgetChanges: state.budgetChanges.map((c) => (c.id === id ? response.data : c)),
        currentBudgetChange: state.currentBudgetChange?.id === id ? response.data : state.currentBudgetChange,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeBudgetChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteBudgetChange(id);
      set((state) => ({
        budgetChanges: state.budgetChanges.filter((c) => c.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitBudgetChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitBudgetChange(id);
      set((state) => ({
        budgetChanges: state.budgetChanges.map((c) => (c.id === id ? response.data : c)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentBudgetChange: (change) => {
    set({ currentBudgetChange: change });
  },
}));
