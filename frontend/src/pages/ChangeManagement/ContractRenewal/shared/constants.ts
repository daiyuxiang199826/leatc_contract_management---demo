import type { WorkflowStatus } from '../../../types';

// 续签类型映射
export const RENEWAL_TYPE_MAP: Record<string, { label: string; color: string }> = {
  manual: { label: '手动续签', color: 'blue' },
  auto: { label: '自动续签', color: 'green' },
};

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

// 单据状态映射（WorkflowStatus）
export const STATUS_MAP: Record<WorkflowStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  approved: { label: '已通过', color: 'success' },
  rejected: { label: '已驳回', color: 'error' },
  withdrawn: { label: '已撤销', color: 'warning' },
  voided: { label: '已作废', color: 'default' },
  completed: { label: '登记完成', color: 'success' },
};
