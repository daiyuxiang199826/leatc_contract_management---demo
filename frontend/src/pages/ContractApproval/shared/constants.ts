/**
 * 合同审批模块 - 常量和类型定义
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

// 补充协议状态配置
export const SUPPLEMENTARY_STATUS_MAP: Record<SupplementaryContractStatus, { label: string; color: string }> = {
  pending_sign: { label: '待签章', color: 'warning' },
  signed: { label: '已签章', color: 'success' },
};

// 收付款类型配置
export const PAYMENT_TYPE_COLOR: Record<string, string> = {
  receipt: 'blue',
  payment: 'green',
};

export const PAYMENT_TYPE_LABEL: Record<string, string> = {
  receipt: '收款合同',
  payment: '付款合同',
};

// 价格类型配置
export const PRICE_TYPE_COLOR: Record<string, string> = {
  total: 'purple',
  unit: 'cyan',
  rate: 'orange',
};

export const PRICE_TYPE_LABEL: Record<string, string> = {
  total: '总价合同',
  unit: '单价合同',
  rate: '费率合同',
};

// 签约方角色配置
export const PARTY_ROLE_LABEL: Record<string, string> = {
  partyA: '甲方',
  partyB: '乙方',
  partyC: '丙方',
  other: '其他',
};

// 合同类型选项
export const CONTRACT_TYPE_OPTIONS = [
  { value: '采购合同', label: '采购合同' },
  { value: '销售合同', label: '销售合同' },
  { value: '服务合同', label: '服务合同' },
  { value: '租赁合同', label: '租赁合同' },
  { value: '工程合同', label: '工程合同' },
];

// 活动标签类型
export type ActiveTab = ContractStatus | 'all';

// Tab key 列表（合同审批模块）
export const APPROVAL_TAB_KEYS: ActiveTab[] = [
  'all',
  'pending_approval',
  'draft',
  'pending',
  'completed',
  'terminated',
];

// 生成带数量的 Tab 配置
export function getTabItemsWithCount(counts: Record<ActiveTab, number>) {
  return APPROVAL_TAB_KEYS.map((key) => ({
    key,
    label: key === 'all'
      ? `全部 (${counts.all})`
      : `${CONTRACT_STATUS_MAP[key as ContractStatus].label} (${counts[key]})`,
  }));
}
