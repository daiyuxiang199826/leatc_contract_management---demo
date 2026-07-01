import { create } from 'zustand';
import * as contractApi from '../api/contract';
import type { Contract, ContractTemplate, ContractFilter, ContractStatus } from '../types';

interface ContractState {
  contracts: Contract[];
  currentContract: Contract | null;
  templates: ContractTemplate[];
  currentTemplate: ContractTemplate | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  filter: ContractFilter;
  activeTab: ContractStatus | 'all';
  fetchContracts: () => Promise<void>;
  fetchContractById: (id: string) => Promise<Contract | null>;
  addContract: (data: Partial<Contract>) => Promise<Contract | null>;
  editContract: (id: string, data: Partial<Contract>) => Promise<Contract | null>;
  removeContract: (id: string) => Promise<boolean>;
  submitContract: (id: string) => Promise<Contract | null>;
  withdrawContract: (id: string) => Promise<Contract | null>;
  approveContract: (id: string) => Promise<Contract | null>;
  finishDrafting: (id: string) => Promise<Contract | null>;
  updateContractContent: (id: string, content: string, wordCount: number) => Promise<Contract | null>;
  fetchTemplates: () => Promise<void>;
  fetchTemplateById: (id: string) => Promise<ContractTemplate | null>;
  setFilter: (filter: Partial<ContractFilter>) => void;
  setActiveTab: (tab: ContractStatus | 'all') => void;
  clearError: () => void;
}

export const useContractStore = create<ContractState>((set, get) => ({
  contracts: [],
  currentContract: null,
  templates: [],
  currentTemplate: null,
  listLoading: false,
  mutationLoading: false,
  error: null,
  filter: {},
  activeTab: 'all',

  fetchContracts: async () => {
    set({ listLoading: true, error: null });
    try {
      const { filter, activeTab } = get();
      const effectiveFilter = { ...filter, status: activeTab === 'all' ? undefined : activeTab };
      const response = await contractApi.getContractList(effectiveFilter);
      if (response.success) {
        set({ contracts: response.data, listLoading: false });
      } else {
        set({ error: response.message || '获取合同列表失败', listLoading: false });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取合同列表失败', listLoading: false });
    }
  },

  fetchContractById: async (id: string) => {
    set({ listLoading: true, error: null });
    try {
      const response = await contractApi.getContractDetail(id);
      if (response.success) {
        set({ currentContract: response.data, listLoading: false });
        return response.data;
      }
      set({ error: response.message || '获取合同详情失败', listLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取合同详情失败', listLoading: false });
      return null;
    }
  },

  addContract: async (data: Partial<Contract>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.createContract(data);
      if (response.success) {
        const { contracts } = get();
        set({ contracts: [response.data, ...contracts], currentContract: response.data, mutationLoading: false });
        return response.data;
      }
      set({ error: response.message || '创建合同失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建合同失败', mutationLoading: false });
      return null;
    }
  },

  editContract: async (id: string, data: Partial<Contract>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.updateContract(id, data);
      if (response.success) {
        const { contracts } = get();
        set({
          contracts: contracts.map(c => c.id === id ? response.data : c),
          currentContract: response.data,
          mutationLoading: false,
        });
        return response.data;
      }
      set({ error: response.message || '更新合同失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新合同失败', mutationLoading: false });
      return null;
    }
  },

  removeContract: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.deleteContract(id);
      if (response.success) {
        const { contracts } = get();
        set({ contracts: contracts.filter(c => c.id !== id), mutationLoading: false });
        return true;
      }
      set({ error: response.message || '删除合同失败', mutationLoading: false });
      return false;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除合同失败', mutationLoading: false });
      return false;
    }
  },

  submitContract: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.submitContract(id);
      if (response.success) {
        const { contracts } = get();
        set({
          contracts: contracts.map(c => c.id === id ? response.data : c),
          currentContract: response.data,
          mutationLoading: false,
        });
        return response.data;
      }
      set({ error: response.message || '提交合同失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交合同失败', mutationLoading: false });
      return null;
    }
  },

  withdrawContract: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.withdrawContract(id);
      if (response.success) {
        const { contracts } = get();
        set({
          contracts: contracts.map(c => c.id === id ? response.data : c),
          currentContract: response.data,
          mutationLoading: false,
        });
        return response.data;
      }
      set({ error: response.message || '撤回合同失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '撤回合同失败', mutationLoading: false });
      return null;
    }
  },

  approveContract: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.approveContract(id);
      if (response.success) {
        const { contracts } = get();
        set({
          contracts: contracts.map(c => c.id === id ? response.data : c),
          currentContract: response.data,
          mutationLoading: false,
        });
        return response.data;
      }
      set({ error: response.message || '审批合同失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批合同失败', mutationLoading: false });
      return null;
    }
  },

  finishDrafting: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.finishDrafting(id);
      if (response.success) {
        const { contracts } = get();
        set({
          contracts: contracts.map(c => c.id === id ? response.data : c),
          currentContract: response.data,
          mutationLoading: false,
        });
        return response.data;
      }
      set({ error: response.message || '完成起草失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '完成起草失败', mutationLoading: false });
      return null;
    }
  },

  updateContractContent: async (id: string, content: string, wordCount: number) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await contractApi.updateContractContent(id, content, wordCount);
      if (response.success) {
        const { contracts } = get();
        set({
          contracts: contracts.map(c => c.id === id ? response.data : c),
          currentContract: response.data,
          mutationLoading: false,
        });
        return response.data;
      }
      set({ error: response.message || '保存正文失败', mutationLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '保存正文失败', mutationLoading: false });
      return null;
    }
  },

  fetchTemplates: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await contractApi.getContractTemplateList();
      if (response.success) {
        set({ templates: response.data, listLoading: false });
      } else {
        set({ error: response.message || '获取范本列表失败', listLoading: false });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取范本列表失败', listLoading: false });
    }
  },

  fetchTemplateById: async (id: string) => {
    set({ listLoading: true, error: null });
    try {
      const response = await contractApi.getContractTemplateDetail(id);
      if (response.success) {
        set({ currentTemplate: response.data, listLoading: false });
        return response.data;
      }
      set({ error: response.message || '获取范本详情失败', listLoading: false });
      return null;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取范本详情失败', listLoading: false });
      return null;
    }
  },

  setFilter: (filter: Partial<ContractFilter>) => {
    set({ filter: { ...get().filter, ...filter } });
  },

  setActiveTab: (tab: ContractStatus | 'all') => {
    set({ activeTab: tab });
  },

  clearError: () => set({ error: null }),
}));
