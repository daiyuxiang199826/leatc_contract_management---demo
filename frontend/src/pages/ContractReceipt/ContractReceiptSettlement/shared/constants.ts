import type { ReceiptSettlementStatus, UncollectedHandlingType } from '@/types';

// 结算状态映射
export const RECEIPT_SETTLEMENT_STATUS_MAP: Record<ReceiptSettlementStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  completed: { label: '已完成', color: 'success' },
  terminated: { label: '已终止', color: 'warning' },
};

// 未收款处理类型映射
export const UNCOLLECTED_HANDLING_MAP: Record<UncollectedHandlingType, { label: string; color: string }> = {
  continue_chase: { label: '继续追收', color: 'processing' },
  abandon: { label: '放弃收款', color: 'warning' },
  bad_debt: { label: '转为坏账', color: 'error' },
  none: { label: '无未收款', color: 'success' },
};

// 未收款处理类型选项（用于下拉选择）
export const UNCOLLECTED_HANDLING_OPTIONS = [
  { value: 'continue_chase', label: '继续追收' },
  { value: 'abandon', label: '放弃收款' },
  { value: 'bad_debt', label: '转为坏账' },
  { value: 'none', label: '无未收款' },
];