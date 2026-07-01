import type { ContractChangeStatus } from '../../../types';

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

// 价格类型颜色映射
export const PRICE_TYPE_MAP: Record<string, { label: string; color: string }> = {
  total: { label: '总价', color: 'blue' },
  unit: { label: '单价', color: 'green' },
  rate: { label: '费率', color: 'purple' },
};

// 变更单状态映射
export const STATUS_MAP: Record<ContractChangeStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  rejected: { label: '退回草稿', color: 'warning' },
  completed: { label: '已完成', color: 'success' },
  terminated: { label: '已终止', color: 'default' },
};