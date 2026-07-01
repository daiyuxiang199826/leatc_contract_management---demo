// 中标通知模块筛选字段配置

import type { FilterFieldConfig } from '../../../../components/ListFilter';
import { STATUS_MAP } from './constants';

// 从 STATUS_MAP 生成单据状态筛选选项
const statusOptions = Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value }));

// 中标通知列表筛选字段
export const biddingAwardNoticeFilterFields: FilterFieldConfig[] = [
  { name: 'biddingDocumentName', label: '招标项目', type: 'input', placeholder: '请输入', fixed: true },
  { name: 'status', label: '单据状态', type: 'select', options: statusOptions, fixed: true },
];
