import type { FilterFieldConfig } from '@/components/ListFilter';

/**
 * 履约保证金收取筛选配置
 */
export const collectionFilterConfig: FilterFieldConfig[] = [
  {
    field: 'keyword',
    label: '合同编号/名称',
    type: 'text',
    placeholder: '请输入合同编号或名称',
    fixed: true,
  },
  {
    field: 'partyB',
    label: '签约方',
    type: 'text',
    placeholder: '请输入签约方名称',
  },
  {
    field: 'collectionDateStart',
    label: '收取日期起',
    type: 'date',
    placeholder: '请选择起始日期',
  },
  {
    field: 'collectionDateEnd',
    label: '收取日期止',
    type: 'date',
    placeholder: '请选择截止日期',
  },
  {
    field: 'status',
    label: '收取状态',
    type: 'select',
    placeholder: '请选择收取状态',
    options: [
      { value: 'pending', label: '待收取' },
      { value: 'partial', label: '部分收取' },
      { value: 'collected', label: '已收取' },
    ],
  },
];