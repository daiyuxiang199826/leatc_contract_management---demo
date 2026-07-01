/**
 * 补充协议状态管理
 */

import { create } from 'zustand';
import type { SupplementaryContract } from '../types';
import * as api from '../api/supplementaryContract';

interface SupplementaryContractStore {
  // 状态
  supplementaryContracts: SupplementaryContract[];
  currentSupplementary: SupplementaryContract | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;

  // 方法
  fetchSupplementaryContracts: () => Promise<void>;
  fetchSupplementaryByMainContract: (mainContractId: string) => Promise<SupplementaryContract[]>;
  fetchSupplementaryByChangeId: (changeId: string) => Promise<SupplementaryContract | null>;
  fetchSupplementaryById: (id: string) => Promise<void>;
  createSupplementaryContract: (data: Partial<SupplementaryContract>) => Promise<SupplementaryContract>;
  completeSign: (id: string, signDate: string) => Promise<void>;
}

export const useSupplementaryContractStore = create<SupplementaryContractStore>((set) => ({
  // 初始状态
  supplementaryContracts: [],
  currentSupplementary: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  // 获取所有补充协议列表
  fetchSupplementaryContracts: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.fetchSupplementaryContracts();
      set({ supplementaryContracts: response.data, listLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取补充协议列表失败',
        listLoading: false,
      });
    }
  },

  // 根据主合同ID获取补充协议列表
  fetchSupplementaryByMainContract: async (mainContractId: string) => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.fetchSupplementaryByMainContract(mainContractId);
      set({ listLoading: false });
      return response.data;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取补充协议列表失败',
        listLoading: false,
      });
      return [];
    }
  },

  // 根据变更单ID获取补充协议
  fetchSupplementaryByChangeId: async (changeId: string) => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.fetchSupplementaryByChangeId(changeId);
      set({ listLoading: false });
      return response.data;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取补充协议失败',
        listLoading: false,
      });
      return null;
    }
  },

  // 获取补充协议详情
  fetchSupplementaryById: async (id: string) => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.fetchSupplementaryById(id);
      set({ currentSupplementary: response.data, listLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取补充协议详情失败',
        listLoading: false,
      });
    }
  },

  // 创建补充协议
  createSupplementaryContract: async (data: Partial<SupplementaryContract>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.createSupplementaryContract(data);
      set((state) => ({
        supplementaryContracts: [...state.supplementaryContracts, response.data],
        mutationLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '创建补充协议失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 完成签章
  completeSign: async (id: string, signDate: string) => {
    set({ mutationLoading: true, error: null });
    try {
      await api.completeSign(id, signDate);
      set((state) => ({
        supplementaryContracts: state.supplementaryContracts.map(item =>
          item.id === id ? { ...item, status: 'signed' as const, signDate, updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-') } : item
        ),
        currentSupplementary: state.currentSupplementary?.id === id
          ? { ...state.currentSupplementary, status: 'signed' as const, signDate, updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-') }
          : state.currentSupplementary,
        mutationLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '签章失败',
        mutationLoading: false,
      });
      throw error;
    }
  },
}));
