import { create } from 'zustand';
import type { ContractTemplate } from '../types';
import * as api from '../api/contractTemplate';

interface ContractTemplateState {
  templates: ContractTemplate[];
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchTemplates: () => Promise<void>;
  addTemplate: (data: Partial<ContractTemplate>) => Promise<ContractTemplate>;
  updateTemplate: (id: string, data: Partial<ContractTemplate>) => Promise<void>;
  removeTemplate: (id: string) => Promise<void>;
  copyTemplate: (id: string) => Promise<ContractTemplate>;
  toggleStatus: (id: string) => Promise<void>;
}

export const useContractTemplateStore = create<ContractTemplateState>((set) => ({
  templates: [],
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchTemplates: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.getContractTemplateList();
      set({ templates: response.data, listLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取列表失败',
        listLoading: false,
      });
    }
  },

  addTemplate: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.createContractTemplate(data);
      set((state) => ({
        templates: [response.data, ...state.templates],
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '创建失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  updateTemplate: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.updateContractTemplate(id, data);
      set((state) => ({
        templates: state.templates.map((t) =>
          t.id === id ? response.data : t
        ),
        mutationLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '更新失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  removeTemplate: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.deleteContractTemplate(id);
      set((state) => ({
        templates: state.templates.filter((t) => t.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '删除失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  copyTemplate: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.copyContractTemplate(id);
      set((state) => ({
        templates: [response.data, ...state.templates],
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '复制失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  toggleStatus: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.toggleContractTemplateStatus(id);
      set((state) => ({
        templates: state.templates.map((t) =>
          t.id === id ? response.data : t
        ),
        mutationLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '状态切换失败',
        mutationLoading: false,
      });
      throw error;
    }
  },
}));
