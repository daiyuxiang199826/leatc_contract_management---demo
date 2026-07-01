// 项目管理模块级常量

import type { ProjectStatusLabel } from './types';

// 项目状态颜色映射
export const PROJECT_STATUS_COLOR: Record<string, string> = {
  normal: 'success',
  closed: 'default',
};

// 项目状态标签映射
export const PROJECT_STATUS_LABEL: Record<string, ProjectStatusLabel> = {
  normal: '正常',
  closed: '已关闭',
};

// 项目状态选项列表
export const PROJECT_STATUS_OPTIONS = [
  { label: '正常', value: 'normal' },
  { label: '已关闭', value: 'closed' },
];

// 默认 Modal 宽度
export const DEFAULT_MODAL_WIDTH = 750;