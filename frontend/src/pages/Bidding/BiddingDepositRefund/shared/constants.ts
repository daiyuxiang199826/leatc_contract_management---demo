// 投标保证金退还模块常量和类型定义

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

export const STATUS_MAP: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  approved: { label: '已通过', color: 'success' },
  rejected: { label: '已驳回', color: 'error' },
  withdrawn: { label: '已撤销', color: 'warning' },
  voided: { label: '已作废', color: 'default' },
  completed: { label: '登记完成', color: 'success' },
};

export const REFUND_STATUS_MAP: Record<string, { label: string; color: string }> = {
  pending: { label: '待退还', color: 'default' },
  refunding: { label: '退还中', color: 'processing' },
  refunded: { label: '已退还', color: 'success' },
};

export { REFUND_METHOD_OPTIONS } from '../../../../api/biddingCommon';
