// 项目管理 Store

import { create } from 'zustand';
import * as api from '@/api/project';
import type { Project, ProjectStructure, CooperationUnit } from '@/types';

interface ProjectState {
  // 项目列表
  projects: Project[];
  listLoading: boolean;
  
  // 项目结构列表（用于左侧树）
  structures: ProjectStructure[];
  structuresLoading: boolean;
  
  // 合作单位列表（用于选择单位弹窗）
  units: CooperationUnit[];
  unitsLoading: boolean;
  
  // 变更操作 loading
  mutationLoading: boolean;
  
  // 错误信息
  error: string | null;
  
  // 获取项目列表
  fetchProjects: () => Promise<void>;
  
  // 获取项目详情
  fetchProjectDetail: (id: string) => Promise<Project | null>;
  
  // 获取项目结构列表
  fetchStructures: () => Promise<void>;
  
  // 获取合作单位列表
  fetchUnits: () => Promise<void>;
  
  // 创建项目
  addProject: (project: Omit<Project, 'id' | 'projectNo' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  
  // 更新项目
  editProject: (id: string, project: Partial<Project>) => Promise<void>;
  
  // 删除项目
  removeProject: (id: string) => Promise<void>;
  
  // 关闭项目
  closeProject: (id: string) => Promise<void>;
  
  // 校验项目名称唯一性
  checkProjectNameUnique: (projectName: string, excludeId?: string) => Promise<boolean>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  listLoading: false,
  structures: [],
  structuresLoading: false,
  units: [],
  unitsLoading: false,
  mutationLoading: false,
  error: null,

  // 获取项目列表
  fetchProjects: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await api.getProjectList();
      if (response.success) {
        set({ projects: response.data, listLoading: false });
      } else {
        set({ error: response.message || '获取项目列表失败', listLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取项目列表失败',
        listLoading: false,
      });
    }
  },

  // 获取项目详情
  fetchProjectDetail: async (id: string) => {
    try {
      const response = await api.getProjectDetail(id);
      if (response.success) {
        return response.data;
      } else {
        set({ error: response.message || '获取项目详情失败' });
        return null;
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取项目详情失败',
      });
      return null;
    }
  },

  // 获取项目结构列表
  fetchStructures: async () => {
    set({ structuresLoading: true, error: null });
    try {
      const response = await api.getProjectStructureList();
      if (response.success) {
        set({ structures: response.data, structuresLoading: false });
      } else {
        set({ error: response.message || '获取项目结构列表失败', structuresLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取项目结构列表失败',
        structuresLoading: false,
      });
    }
  },

  // 获取合作单位列表
  fetchUnits: async () => {
    set({ unitsLoading: true, error: null });
    try {
      const response = await api.getUnitListForSelect();
      if (response.success) {
        set({ units: response.data, unitsLoading: false });
      } else {
        set({ error: response.message || '获取合作单位列表失败', unitsLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取合作单位列表失败',
        unitsLoading: false,
      });
    }
  },

  // 创建项目
  addProject: async (project: Omit<Project, 'id' | 'projectNo' | 'createdAt' | 'updatedAt'>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.createProject(project);
      if (response.success) {
        // 重新加载列表
        await get().fetchProjects();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '创建项目失败', mutationLoading: false });
        throw new Error(response.message || '创建项目失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '创建项目失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 更新项目
  editProject: async (id: string, project: Partial<Project>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.updateProject(id, project);
      if (response.success) {
        // 重新加载列表
        await get().fetchProjects();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '更新项目失败', mutationLoading: false });
        throw new Error(response.message || '更新项目失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '更新项目失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 删除项目
  removeProject: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.deleteProject(id);
      if (response.success) {
        // 重新加载列表
        await get().fetchProjects();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '删除项目失败', mutationLoading: false });
        throw new Error(response.message || '删除项目失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '删除项目失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 关闭项目
  closeProject: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.closeProject(id);
      if (response.success) {
        // 重新加载列表
        await get().fetchProjects();
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '关闭项目失败', mutationLoading: false });
        throw new Error(response.message || '关闭项目失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '关闭项目失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 校验项目名称唯一性
  checkProjectNameUnique: async (projectName: string, excludeId?: string) => {
    try {
      const response = await api.checkProjectNameUnique(projectName, excludeId);
      return response.success && response.data;
    } catch {
      return false;
    }
  },
}));