import type { FilterFieldConfig } from '@/components/ListFilter';

/**
 * 履约进度跟踪筛选配置
 */
export const filterFields: FilterFieldConfig[] = [
  {
    type: 'text',
    name: 'keyword',
    label: '合同编号/名称',
    placeholder: '请输入合同编号或名称',
  },
  {
    type: 'select',
    name: 'performanceStatus',
    label: '履约状态',
    placeholder: '请选择履约状态',
    options: [
      { label: '全部', value: '' },
      { label: '待设置', value: 'pending' },
      { label: '执行中', value: 'in_progress' },
      { label: '已完成', value: 'completed' },
      { label: '已延期', value: 'delayed' },
    ],
  },
  {
    type: 'text',
    name: 'handler',
    label: '经办人',
    placeholder: '请输入经办人姓名',
  },
];