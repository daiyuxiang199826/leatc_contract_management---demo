import type { FilterFieldConfig } from '../../../components/ListFilter';
import { CONTRACT_TYPE_OPTIONS, STATUS_OPTIONS } from './constants';

// 筛选字段配置
export const filterFields: FilterFieldConfig[] = [
  { name: 'contractType', label: '合同类型', type: 'select', options: CONTRACT_TYPE_OPTIONS, fixed: true },
  { name: 'status', label: '状态', type: 'select', options: STATUS_OPTIONS, fixed: true },
];
