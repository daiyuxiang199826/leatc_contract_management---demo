// 数据字典管理筛选配置

import type { FilterFieldConfig } from '@/components/ListFilter';

// 数据字典管理筛选字段配置
export const filterFields: FilterFieldConfig[] = [
  {
    name: 'status',
    label: '状态',
    type: 'select',
    placeholder: '请选择状态',
    options: [
      { label: '启用', value: 'enabled' },
      { label: '停用', value: 'disabled' },
    ],
  },
  {
    name: 'isSystem',
    label: '系统内置',
    type: 'select',
    placeholder: '请选择',
    options: [
      { label: '是', value: 'true' },
      { label: '否', value: 'false' },
    ],
  },
];