import type { IssueType, IssueSeverity, IssueStatus, ResponsibilityParty, ProcessResult } from '@/types';

// 问题类型颜色映射
export const ISSUE_TYPE_COLOR: Record<IssueType, string> = {
  '质量问题': 'orange',
  '延期问题': 'blue',
  '违约行为': 'red',
  '其他': 'default',
};

// 问题严重程度颜色映射
export const ISSUE_SEVERITY_COLOR: Record<IssueSeverity, string> = {
  '一般': 'default',
  '较重': 'warning',
  '严重': 'error',
};

// 问题状态颜色映射
export const ISSUE_STATUS_COLOR: Record<IssueStatus, string> = {
  pending: 'default',
  processing: 'processing',
  resolved: 'success',
  escalated: 'error',
};

// 问题状态名称映射
export const ISSUE_STATUS_MAP: Record<IssueStatus, string> = {
  pending: '待处理',
  processing: '处理中',
  resolved: '已解决',
  escalated: '已升级',
};

// 责任方颜色映射
export const RESPONSIBILITY_COLOR: Record<ResponsibilityParty, string> = {
  '我方': 'blue',
  '对方': 'red',
  '双方': 'orange',
  '不可抗力': 'default',
};

// 处理结果颜色映射
export const PROCESS_RESULT_COLOR: Record<ProcessResult, string> = {
  '已解决': 'success',
  '部分解决': 'warning',
  '未解决': 'error',
};

// 问题类型选项
export const ISSUE_TYPE_OPTIONS = [
  { label: '质量问题', value: '质量问题' },
  { label: '延期问题', value: '延期问题' },
  { label: '违约行为', value: '违约行为' },
  { label: '其他', value: '其他' },
];

// 问题严重程度选项
export const ISSUE_SEVERITY_OPTIONS = [
  { label: '一般', value: '一般' },
  { label: '较重', value: '较重' },
  { label: '严重', value: '严重' },
];

// 责任方选项
export const RESPONSIBILITY_OPTIONS = [
  { label: '我方', value: '我方' },
  { label: '对方', value: '对方' },
  { label: '双方', value: '双方' },
  { label: '不可抗力', value: '不可抗力' },
];

// 处理结果选项
export const PROCESS_RESULT_OPTIONS = [
  { label: '已解决', value: '已解决' },
  { label: '部分解决', value: '部分解决' },
  { label: '未解决', value: '未解决' },
];