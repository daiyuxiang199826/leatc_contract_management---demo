/**
 * 合同起草模块 - 常量和类型定义
 */

import type { ContractStatus } from '../../../types';

// 合同状态配置：标签文本和颜色（合同模块专用，包含合同特有的状态）
export const CONTRACT_STATUS_MAP: Record<ContractStatus, { label: string; color: string }> = {
  drafting: { label: '起草中', color: 'default' },
  pending_approval: { label: '待发起', color: 'blue' },
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  approved: { label: '已通过', color: 'success' },
  rejected: { label: '已驳回', color: 'error' },
  terminated: { label: '已终止', color: 'warning' },
  completed: { label: '已完成', color: 'success' },
};

// 标签页配置（合同起草模块只有全部和起草中两个标签）
export const TAB_ITEMS = [
  { key: 'all', label: '全部' },
  { key: 'drafting', label: '起草中' },
];

// 收付款类型配置
export const PAYMENT_TYPE_MAP: Record<string, { label: string; color: string }> = {
  receipt: { label: '收款合同', color: 'blue' },
  payment: { label: '付款合同', color: 'green' },
};

// 价格类型配置
export const PRICE_TYPE_MAP: Record<string, { label: string; color: string }> = {
  total: { label: '总价合同', color: 'purple' },
  unit: { label: '单价合同', color: 'cyan' },
  rate: { label: '费率合同', color: 'orange' },
};

// 签约方角色配置
export const PARTY_ROLE_MAP: Record<string, string> = {
  partyA: '甲方',
  partyB: '乙方',
  partyC: '丙方',
  other: '其他',
};

// 活动标签类型
export type ActiveTab = 'all' | 'drafting';