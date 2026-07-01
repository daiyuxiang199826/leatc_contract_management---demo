import type { WorkflowStatus, ReceiptMethod } from '../../../types';

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

// 单据状态映射
export const STATUS_MAP: Record<WorkflowStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  approved: { label: '已通过', color: 'success' },
  rejected: { label: '已驳回', color: 'error' },
  withdrawn: { label: '已撤销', color: 'warning' },
  voided: { label: '已作废', color: 'default' },
  completed: { label: '登记完成', color: 'success' },
};

// 收款方式选项
export const RECEIPT_METHOD_OPTIONS: { label: ReceiptMethod; value: ReceiptMethod }[] = [
  { label: '银行转账', value: '银行转账' },
  { label: '承兑汇票', value: '承兑汇票' },
  { label: '现金', value: '现金' },
  { label: '其他', value: '其他' },
];

// 单据状态选项
export const STATUS_OPTIONS = [
  { label: '草稿', value: 'draft' },
  { label: '审批中', value: 'pending' },
  { label: '已通过', value: 'approved' },
  { label: '已驳回', value: 'rejected' },
];
