import type { WorkflowStatus, PriceType, InvoiceType } from '../../../types';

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

// 价格类型映射
export const PRICE_TYPE_MAP: Record<PriceType, { label: string; color: string }> = {
  total: { label: '总价', color: 'blue' },
  unit: { label: '单价', color: 'green' },
  rate: { label: '费率', color: 'purple' },
};

// 开票类型选项
export const INVOICE_TYPE_OPTIONS: { label: InvoiceType; value: InvoiceType }[] = [
  { label: '增值税专用发票', value: '增值税专用发票' },
  { label: '普通发票', value: '普通发票' },
  { label: '电子发票', value: '电子发票' },
  { label: '其他', value: '其他' },
];

// 单据状态选项
export const STATUS_OPTIONS = [
  { label: '草稿', value: 'draft' },
  { label: '审批中', value: 'pending' },
  { label: '已通过', value: 'approved' },
  { label: '已驳回', value: 'rejected' },
];
