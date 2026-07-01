import type { FilterFieldConfig } from '../../../components/ListFilter';
import { STATUS_MAP } from './constants';

// 从 STATUS_MAP 生成单据状态筛选选项
const statusOptions = Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value }));

export const filterFields: FilterFieldConfig[] = [
  { name: 'keyword', label: '合同编号/名称', type: 'input', placeholder: '请输入合同编号或名称', fixed: true },
  { name: 'renewalNo', label: '续签编号', type: 'input', placeholder: '请输入续签编号', fixed: true },
  { name: 'status', label: '单据状态', type: 'select', options: statusOptions, fixed: true },
  { name: 'renewalType', label: '续签类型', type: 'select', options: [
    { label: '手动续签', value: 'manual' },
    { label: '自动续签', value: 'auto' },
  ] },
];
