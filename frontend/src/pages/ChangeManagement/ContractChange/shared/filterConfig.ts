import type { FilterFieldConfig } from '../../../components/ListFilter';
import { STATUS_MAP } from './constants';

// 从 STATUS_MAP 生成单据状态筛选选项
const statusOptions = Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value }));

// 筛选字段配置
export const filterFields: FilterFieldConfig[] = [
  { name: 'priceType', label: '价格类型', type: 'select', options: [
    { label: '总价', value: 'total' },
    { label: '单价', value: 'unit' },
    { label: '费率', value: 'rate' },
  ], fixed: true },
  { name: 'status', label: '单据状态', type: 'select', options: statusOptions, fixed: true },
  { name: 'projectId', label: '所属项目', type: 'input', placeholder: '请输入项目名称' },
];