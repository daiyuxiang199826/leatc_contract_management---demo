// 数据字典管理 Store

import { create } from 'zustand';
import * as api from '@/api/dictionary';
import type { DictionaryCategory, DictionaryItem } from '@/types';

interface DictionaryState {
  // 字典分类列表
  categories: DictionaryCategory[];
  categoriesLoading: boolean;
  
  // 当前选中分类
  selectedCategoryId: string | null;
  selectedCategory: DictionaryCategory | null;
  
  // 字典项列表
  items: DictionaryItem[];
  itemsLoading: boolean;
  
  // 变更操作 loading
  mutationLoading: boolean;
  
  // 错误信息
  error: string | null;
  
  // 获取字典分类列表
  fetchCategories: () => Promise<void>;
  
  // 选择字典分类
  selectCategory: (categoryId: string) => Promise<void>;
  
  // 获取字典项列表
  fetchItems: (categoryId: string) => Promise<void>;
  
  // 创建字典项
  addItem: (item: Omit<DictionaryItem, 'id'>) => Promise<void>;
  
  // 更新字典项
  editItem: (id: string, item: Partial<DictionaryItem>) => Promise<void>;
  
  // 删除字典项
  removeItem: (id: string) => Promise<void>;
  
  // 启用/停用字典项
  toggleItemStatus: (id: string) => Promise<void>;
}

export const useDictionaryStore = create<DictionaryState>((set, get) => ({
  categories: [],
  categoriesLoading: false,
  selectedCategoryId: null,
  selectedCategory: null,
  items: [],
  itemsLoading: false,
  mutationLoading: false,
  error: null,

  // 获取字典分类列表
  fetchCategories: async () => {
    set({ categoriesLoading: true, error: null });
    try {
      const response = await api.getDictionaryCategoryList();
      if (response.success) {
        set({ categories: response.data, categoriesLoading: false });
      } else {
        set({ error: response.message || '获取字典分类失败', categoriesLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取字典分类失败',
        categoriesLoading: false,
      });
    }
  },

  // 选择字典分类
  selectCategory: async (categoryId: string) => {
    const { categories } = get();
    const category = categories.find(c => c.id === categoryId);
    
    set({ selectedCategoryId: categoryId, selectedCategory: category || null });
    
    // 自动加载该分类下的字典项
    if (category) {
      await get().fetchItems(categoryId);
    }
  },

  // 获取字典项列表
  fetchItems: async (categoryId: string) => {
    set({ itemsLoading: true, error: null });
    try {
      const response = await api.getDictionaryItemList(categoryId);
      if (response.success) {
        set({ items: response.data, itemsLoading: false });
      } else {
        set({ error: response.message || '获取字典项失败', itemsLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取字典项失败',
        itemsLoading: false,
      });
    }
  },

  // 创建字典项
  addItem: async (item: Omit<DictionaryItem, 'id'>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.createDictionaryItem(item);
      if (response.success) {
        // 重新加载字典项列表
        const { selectedCategoryId } = get();
        if (selectedCategoryId) {
          await get().fetchItems(selectedCategoryId);
        }
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '创建字典项失败', mutationLoading: false });
        throw new Error(response.message || '创建字典项失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '创建字典项失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 更新字典项
  editItem: async (id: string, item: Partial<DictionaryItem>) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.updateDictionaryItem(id, item);
      if (response.success) {
        // 重新加载字典项列表
        const { selectedCategoryId } = get();
        if (selectedCategoryId) {
          await get().fetchItems(selectedCategoryId);
        }
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '更新字典项失败', mutationLoading: false });
        throw new Error(response.message || '更新字典项失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '更新字典项失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 删除字典项
  removeItem: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.deleteDictionaryItem(id);
      if (response.success) {
        // 重新加载字典项列表
        const { selectedCategoryId } = get();
        if (selectedCategoryId) {
          await get().fetchItems(selectedCategoryId);
        }
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '删除字典项失败', mutationLoading: false });
        throw new Error(response.message || '删除字典项失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '删除字典项失败',
        mutationLoading: false,
      });
      throw error;
    }
  },

  // 启用/停用字典项
  toggleItemStatus: async (id: string) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await api.toggleDictionaryItemStatus(id);
      if (response.success) {
        // 重新加载字典项列表
        const { selectedCategoryId } = get();
        if (selectedCategoryId) {
          await get().fetchItems(selectedCategoryId);
        }
        set({ mutationLoading: false });
      } else {
        set({ error: response.message || '切换字典项状态失败', mutationLoading: false });
        throw new Error(response.message || '切换字典项状态失败');
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '切换字典项状态失败',
        mutationLoading: false,
      });
      throw error;
    }
  },
}));