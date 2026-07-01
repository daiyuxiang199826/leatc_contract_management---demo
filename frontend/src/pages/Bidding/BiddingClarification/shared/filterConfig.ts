// 答疑补遗模块筛选字段配置

import type { FilterFieldConfig } from '../../../../components/ListFilter';
import { STATUS_MAP } from './constants';
import { mockProjects } from '../../../../api/biddingCommon';

// 从 STATUS_MAP 生成单据状态筛选选项
const statusOptions = Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value }));

// 所属项目筛选选项
const projectOptions = mockProjects.map((p) => ({ label: p.name, value: p.id }));

// 答疑补遗文件列表筛选字段
export const clarificationFilterFields: FilterFieldConfig[] = [
  // 固定筛选字段
  { name: 'projectId', label: '所属项目', type: 'select', options: projectOptions, fixed: true },
  { name: 'publishDate', label: '发布日期', type: 'date', fixed: true },
  // 展开筛选字段
  { name: 'status', label: '单据状态', type: 'select', options: statusOptions },
];
