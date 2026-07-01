import type { FilterFieldConfig } from '@/components/ListFilter';

// 筛选字段配置
export const filterFields: FilterFieldConfig[] = [
  {
    name: 'projectId',
    label: '所属项目',
    type: 'input',
    fixed: true,
    placeholder: '项目名称模糊搜索',
  },
  {
    name: 'settlementDateRange',
    label: '结算日期',
    type: 'dateRange',
    fixed: true,
  },
  {
    name: 'status',
    label: '单据状态',
    type: 'select',
    fixed: true,
    options: [
      { value: 'draft', label: '草稿' },
      { value: 'pending', label: '审批中' },
      { value: 'completed', label: '已完成' },
      { value: 'terminated', label: '已终止' },
    ],
  },
];