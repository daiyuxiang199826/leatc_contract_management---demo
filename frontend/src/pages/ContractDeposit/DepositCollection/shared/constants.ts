import type { PerformanceDepositCollectionStatus, PerformanceDepositCollectionMethod } from '@/types';

// 收取状态枚举映射
export const COLLECTION_STATUS_MAP: Record<PerformanceDepositCollectionStatus, string> = {
  pending: '待收取',
  partial: '部分收取',
  collected: '已收取',
};

// 收取状态颜色映射
export const COLLECTION_STATUS_COLOR: Record<PerformanceDepositCollectionStatus, string> = {
  pending: 'default',
  partial: 'processing',
  collected: 'success',
};

// 收取方式枚举映射
export const COLLECTION_METHOD_MAP: Record<PerformanceDepositCollectionMethod, string> = {
  cash: '现金',
  guarantee: '保函',
  bank_transfer: '银行转账',
};

// 收取方式选项（用于下拉框）
export const COLLECTION_METHOD_OPTIONS = [
  { value: 'cash', label: '现金' },
  { value: 'guarantee', label: '保函' },
  { value: 'bank_transfer', label: '银行转账' },
];

// 收取状态选项（用于筛选下拉框）
export const COLLECTION_STATUS_OPTIONS = [
  { value: 'pending', label: '待收取' },
  { value: 'partial', label: '部分收取' },
  { value: 'collected', label: '已收取' },
];