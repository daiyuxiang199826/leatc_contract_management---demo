// 评标结果模块常量和类型定义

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

// Mock 数据 - 招标文件列表（简化版，用于评标结果关联）
export const mockBiddingDocuments = [
  { id: '1', documentNo: 'ZB-2024-001', documentName: '某工程建设项目招标文件', projectName: '某工程建设项目', hasDeposit: true, winnerId: '1', winnerName: '某建设集团有限公司' },
  { id: '2', documentNo: 'ZB-2024-002', documentName: '办公设备采购招标文件', projectName: '办公设备采购项目', hasDeposit: false, winnerId: '2', winnerName: '某工程股份有限公司' },
];

// Mock 数据 - 单位列表
export const mockUnits = [
  { id: '1', name: '某建设集团有限公司' },
  { id: '2', name: '某工程股份有限公司' },
  { id: '3', name: '某建筑工程公司' },
  { id: '4', name: '某市政工程公司' },
];
