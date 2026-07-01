import type { FilterFieldConfig } from '@/components/ListFilter';

/**
 * 履约保证金退还筛选配置
 */
export const refundFilterConfig: FilterFieldConfig[] = [
  {
    name: 'keyword',
    label: '合同编号/名称',
    type: 'input',
    placeholder: '请输入合同编号或名称',
    fixed: true,
  },
  {
    name: 'partyB',
    label: '签约方',
    type: 'input',
    placeholder: '请输入签约方名称',
  },
  {
    name: 'refundDateRange',
    label: '退还日期',
    type: 'dateRange',
    fixed: true,
  },
  {
    name: 'status',
    label: '退还状态',
    type: 'select',
    placeholder: '请选择退还状态',
    options: [
      { value: 'none', label: '未退还' },
      { value: 'partial', label: '部分退还' },
      { value: 'full', label: '已全额退还' },
    ],
  },
];