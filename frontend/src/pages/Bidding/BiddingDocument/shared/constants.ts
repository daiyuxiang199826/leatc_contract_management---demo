// 招标文件模块常量和类型定义

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

// 单据状态映射（WorkflowStatus）
export const STATUS_MAP: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  approved: { label: '已通过', color: 'success' },
  rejected: { label: '已驳回', color: 'error' },
  withdrawn: { label: '已撤销', color: 'warning' },
  voided: { label: '已作废', color: 'default' },
  completed: { label: '登记完成', color: 'success' },
};

// 招标状态映射
export const BIDDING_STATUS_MAP: Record<string, { label: string; color: string }> = {
  in_progress: { label: '进行中', color: 'processing' },
  completed: { label: '已完成', color: 'success' },
};

// 从 biddingCommon 重新导出
export { mockProjects, BIDDING_METHOD_OPTIONS, PROCUREMENT_TYPE_OPTIONS, QUALIFICATION_TYPE_OPTIONS } from '../../../../api/biddingCommon';
