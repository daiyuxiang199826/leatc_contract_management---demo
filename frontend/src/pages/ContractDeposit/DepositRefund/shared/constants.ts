import type { PerformanceDepositRefundStatus, PerformanceDepositRefundMethod } from '@/types';

// 退还状态枚举映射
export const REFUND_STATUS_MAP: Record<PerformanceDepositRefundStatus, string> = {
  none: '未退还',
  partial: '部分退还',
  full: '已全额退还',
};

// 退还状态颜色映射
export const REFUND_STATUS_COLOR: Record<PerformanceDepositRefundStatus, string> = {
  none: 'default',
  partial: 'processing',
  full: 'success',
};

// 退还方式枚举映射
export const REFUND_METHOD_MAP: Record<PerformanceDepositRefundMethod, string> = {
  bank_transfer: '银行转账',
  cash: '现金',
  other: '其他',
};

// 退还方式选项（用于下拉框）
export const REFUND_METHOD_OPTIONS = [
  { value: 'bank_transfer', label: '银行转账' },
  { value: 'cash', label: '现金' },
  { value: 'other', label: '其他' },
];

// 退还状态选项（用于筛选下拉框）
export const REFUND_STATUS_OPTIONS = [
  { value: 'none', label: '未退还' },
  { value: 'partial', label: '部分退还' },
  { value: 'full', label: '已全额退还' },
];