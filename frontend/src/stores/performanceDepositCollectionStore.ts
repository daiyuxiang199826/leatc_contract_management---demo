import { create } from 'zustand';
import type { PerformanceDepositCollection, PerformanceDepositCollectionStatus } from '@/types';
import {
  getPerformanceDepositCollectionList,
  getPerformanceDepositCollectionDetail,
  createPerformanceDepositCollection,
  updatePerformanceDepositCollection,
  deletePerformanceDepositCollection,
} from '@/api/performanceDepositCollection';

interface PerformanceDepositCollectionState {
  // 数据
  collections: PerformanceDepositCollection[];
  currentCollection: PerformanceDepositCollection | null;

  // 加载状态
  listLoading: boolean;
  mutationLoading: boolean;

  // 错误信息
  error: string | null;

  // 方法
  fetchCollections: (params?: {
    keyword?: string;
    partyB?: string;
    collectionDateStart?: string;
    collectionDateEnd?: string;
    status?: PerformanceDepositCollectionStatus;
  }) => Promise<void>;
  fetchCollectionById: (id: string) => Promise<void>;
  addCollection: (
    data: Omit<PerformanceDepositCollection, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>;
  editCollection: (id: string, data: Partial<PerformanceDepositCollection>) => Promise<void>;
  removeCollection: (id: string) => Promise<void>;
  setCurrentCollection: (collection: PerformanceDepositCollection | null) => void;
  clearError: () => void;
}

export const usePerformanceDepositCollectionStore = create<PerformanceDepositCollectionState>(
  (set) => ({
    // 初始状态
    collections: [],
    currentCollection: null,
    listLoading: false,
    mutationLoading: false,
    error: null,

    // 获取收取列表
    fetchCollections: async (params) => {
      set({ listLoading: true, error: null });
      try {
        const response = await getPerformanceDepositCollectionList(params);
        if (response.success) {
          set({ collections: response.data, listLoading: false });
        } else {
          set({ error: response.message || '获取列表失败', listLoading: false });
        }
      } catch (err) {
        set({
          error: err instanceof Error ? err.message : '获取列表失败',
          listLoading: false,
        });
      }
    },

    // 获取单个收取详情
    fetchCollectionById: async (id) => {
      set({ listLoading: true, error: null });
      try {
        const response = await getPerformanceDepositCollectionDetail(id);
        if (response.success) {
          set({ currentCollection: response.data, listLoading: false });
        } else {
          set({ error: response.message || '获取详情失败', listLoading: false });
        }
      } catch (err) {
        set({
          error: err instanceof Error ? err.message : '获取详情失败',
          listLoading: false,
        });
      }
    },

    // 新建收取登记
    addCollection: async (data) => {
      set({ mutationLoading: true, error: null });
      try {
        const response = await createPerformanceDepositCollection(data);
        if (response.success) {
          set({ mutationLoading: false });
        } else {
          set({ error: response.message || '新建失败', mutationLoading: false });
          throw new Error(response.message || '新建失败');
        }
      } catch (err) {
        set({
          error: err instanceof Error ? err.message : '新建失败',
          mutationLoading: false,
        });
        throw err;
      }
    },

    // 编辑收取登记
    editCollection: async (id, data) => {
      set({ mutationLoading: true, error: null });
      try {
        const response = await updatePerformanceDepositCollection(id, data);
        if (response.success) {
          set({ mutationLoading: false });
        } else {
          set({ error: response.message || '编辑失败', mutationLoading: false });
          throw new Error(response.message || '编辑失败');
        }
      } catch (err) {
        set({
          error: err instanceof Error ? err.message : '编辑失败',
          mutationLoading: false,
        });
        throw err;
      }
    },

    // 删除收取登记
    removeCollection: async (id) => {
      set({ mutationLoading: true, error: null });
      try {
        const response = await deletePerformanceDepositCollection(id);
        if (response.success) {
          // 从列表中移除
          set((state) => ({
            collections: state.collections.filter((c) => c.id !== id),
            mutationLoading: false,
          }));
        } else {
          set({ error: response.message || '删除失败', mutationLoading: false });
          throw new Error(response.message || '删除失败');
        }
      } catch (err) {
        set({
          error: err instanceof Error ? err.message : '删除失败',
          mutationLoading: false,
        });
        throw err;
      }
    },

    // 设置当前收取记录
    setCurrentCollection: (collection) => {
      set({ currentCollection: collection });
    },

    // 清除错误
    clearError: () => {
      set({ error: null });
    },
  })
);