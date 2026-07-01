import type { WorkflowStatus, PaymentStatus, PriceType } from '../../../types';

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

// 页面模式类型
export type PageMode = 'create' | 'edit';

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

// 付款状态映射
export const PAYMENT_STATUS_MAP: Record<PaymentStatus, { label: string; color: string }> = {
  pending: { label: '待支付', color: 'default' },
  paying: { label: '付款中', color: 'processing' },
  paid: { label: '已支付', color: 'success' },
  failed: { label: '支付失败', color: 'error' },
  refunded: { label: '退票', color: 'warning' },
};

// 价格类型映射
export const PRICE_TYPE_MAP: Record<PriceType, { label: string; color: string }> = {
  total: { label: '总价合同', color: 'blue' },
  unit: { label: '单价合同', color: 'green' },
  rate: { label: '费率合同', color: 'orange' },
};

// 单据状态选项
export const STATUS_OPTIONS = [
  { label: '草稿', value: 'draft' },
  { label: '审批中', value: 'pending' },
  { label: '已通过', value: 'approved' },
  { label: '已驳回', value: 'rejected' },
];

// 付款状态选项
export const PAYMENT_STATUS_OPTIONS = [
  { label: '待支付', value: 'pending' },
  { label: '付款中', value: 'paying' },
  { label: '已支付', value: 'paid' },
  { label: '支付失败', value: 'failed' },
  { label: '退票', value: 'refunded' },
];
