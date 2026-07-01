import { create } from 'zustand';
import type { PerformanceDepositRefund, PerformanceDepositRefundStatus } from '@/types';
import {
  getPerformanceDepositRefundList,
  getPerformanceDepositRefundDetail,
  createPerformanceDepositRefund,
  updatePerformanceDepositRefund,
  deletePerformanceDepositRefund,
} from '@/api/performanceDepositRefund';

interface PerformanceDepositRefundState {
  // 数据
  refunds: PerformanceDepositRefund[];
  currentRefund: PerformanceDepositRefund | null;

  // 加载状态
  listLoading: boolean;
  mutationLoading: boolean;

  // 错误信息
  error: string | null;

  // 方法
  fetchRefunds: (params?: {
    keyword?: string;
    partyB?: string;
    refundDateStart?: string;
    refundDateEnd?: string;
    status?: PerformanceDepositRefundStatus;
  }) => Promise<void>;
  fetchRefundById: (id: string) => Promise<void>;
  addRefund: (
    data: Omit<PerformanceDepositRefund, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>;
  editRefund: (id: string, data: Partial<PerformanceDepositRefund>) => Promise<void>;
  removeRefund: (id: string) => Promise<void>;
  setCurrentRefund: (refund: PerformanceDepositRefund | null) => void;
  clearError: () => void;
}

export const usePerformanceDepositRefundStore = create<PerformanceDepositRefundState>(
  (set) => ({
    // 初始状态
    refunds: [],
    currentRefund: null,
    listLoading: false,
    mutationLoading: false,
    error: null,

    // 获取退还列表
    fetchRefunds: async (params) => {
      set({ listLoading: true, error: null });
      try {
        const response = await getPerformanceDepositRefundList(params);
        if (response.success) {
          set({ refunds: response.data, listLoading: false });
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

    // 获取单个退还详情
    fetchRefundById: async (id) => {
      set({ listLoading: true, error: null });
      try {
        const response = await getPerformanceDepositRefundDetail(id);
        if (response.success) {
          set({ currentRefund: response.data, listLoading: false });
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

    // 新建退还登记
    addRefund: async (data) => {
      set({ mutationLoading: true, error: null });
      try {
        const response = await createPerformanceDepositRefund(data);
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

    // 编辑退还登记
    editRefund: async (id, data) => {
      set({ mutationLoading: true, error: null });
      try {
        const response = await updatePerformanceDepositRefund(id, data);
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

    // 删除退还登记
    removeRefund: async (id) => {
      set({ mutationLoading: true, error: null });
      try {
        const response = await deletePerformanceDepositRefund(id);
        if (response.success) {
          // 从列表中移除
          set((state) => ({
            refunds: state.refunds.filter((r) => r.id !== id),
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

    // 设置当前退还记录
    setCurrentRefund: (refund) => {
      set({ currentRefund: refund });
    },

    // 清除错误
    clearError: () => {
      set({ error: null });
    },
  })
);