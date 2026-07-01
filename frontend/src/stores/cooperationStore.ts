// 合作单位管理 Store

import { create } from 'zustand';
import * as api from '@/api/cooperation';
import type { CooperationUnit } from '@/types';

interface CooperationState {
  // 合作单位列表
  units: CooperationUnit[];
  listLoading: boolean;
  
  // 变更操作 loading
  mutationLoading: boolean;
  
  // 错误信息
  error: string | null;
  
  // 获取合作单位列表
  fetchUnits: () => Promise<void>;
  
  // 获取合作单位详情
  fetchUnitDetail: (id: string) => Promise<CooperationUnit | null>;
  
  // 创建合作单位
  addUnit: (unit: Omit<CooperationUnit, 'id' | 'unitNo' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  
  // 更新合作单位
  editUnit: (id: string, unit: Partial<CooperationUnit>) => Promise<void>;
  
  // 删除合作单位
  removeUnit: (id: string) => Promise<void>;
  
  // 启用/禁用合作单位
  toggleUnitStatus: (id: string) => Promise<void>;
  
  // 校验单位名称唯一性
  checkUnitNameUnique: (unitName: string, excludeId?: string) => Promise<boolean>;
}

export const useCooperationStore = create<CooperationState>((set, get) => ({
  units: [],
  listLoading: false,
  mutationLoading: false,
  error: null,

  // 获取合作单位列表
  fetchUnits: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.getCooperationUnitList();
      if (response.success) {
        set({ units: response.data, listLoading: false });
      } else {
        set({ error: response.message || '获取合作单位列表失败', listLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取合作单位列表失败',
        listLoading: false,
      });
    }
  },

  // 获取合作单位详情
  fetchUnitDetail: async (id: string) => {
    try {
      const response = await api.getCooperationUnitDetail(id);
      if (response.success) {
        return response.data;
      } else {
        set({ error: response.message || '获取合作单位详情失败' });
        return null;
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取合作单位详情失败',
      });
      return null;
    }
  },

  // 创建合作单位
  addUnit: async (unit: Omit<CooperationUnit, 'id' | 'unitNo' | 'createdAt' | 'updatedAt'>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.createCooperationUnit(unit);
      if (response.success) {
        // 重新加载列表
        await get().fetchUnits();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '创建合作单位失败', mutationLoading: false });
        throw new Error(response.message || '创建合作单位失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '创建合作单位失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 更新合作单位
  editUnit: async (id: string, unit: Partial<CooperationUnit>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.updateCooperationUnit(id, unit);
      if (response.success) {
        // 重新加载列表
        await get().fetchUnits();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '更新合作单位失败', mutationLoading: false });
        throw new Error(response.message || '更新合作单位失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '更新合作单位失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 删除合作单位
  removeUnit: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.deleteCooperationUnit(id);
      if (response.success) {
        // 重新加载列表
        await get().fetchUnits();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '删除合作单位失败', mutationLoading: false });
        throw new Error(response.message || '删除合作单位失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '删除合作单位失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 启用/禁用合作单位
  toggleUnitStatus: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.toggleCooperationUnitStatus(id);
      if (response.success) {
        // 重新加载列表
        await get().fetchUnits();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '切换合作单位状态失败', mutationLoading: false });
        throw new Error(response.message || '切换合作单位状态失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '切换合作单位状态失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 校验单位名称唯一性
  checkUnitNameUnique: async (unitName: string, excludeId?: string) => {
    try {
      const response = await api.checkUnitNameUnique(unitName, excludeId);
      return response.success && response.data;
    } catch {
      return false;
    }
  },
}));