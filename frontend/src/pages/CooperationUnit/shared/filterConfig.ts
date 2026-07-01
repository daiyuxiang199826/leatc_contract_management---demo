// 合作单位筛选配置

import type { FilterFieldConfig } from '@/components/ListFilter';
import { UNIT_TYPE_OPTIONS, UNIT_STATUS_OPTIONS, INDUSTRY_OPTIONS } from './constants';

export const filterConfig: FilterFieldConfig[] = [
  {
    name: 'keyword',
    label: '关键字',
    type: 'input',
    placeholder: '单位名称/编号/信用代码',
    fixed: true,
    span: 8,
  },
  {
    name: 'unitType',
    label: '单位类型',
    type: 'select',
    options: UNIT_TYPE_OPTIONS,
    fixed: true,
    span: 8,
  },
  {
    name: 'status',
    label: '状态',
    type: 'select',
    options: UNIT_STATUS_OPTIONS,
    fixed: true,
    span: 8,
  },
  {
    name: 'industry',
    label: '所属行业',
    type: 'select',
    options: INDUSTRY_OPTIONS,
    span: 8,
  },
  {
    name: 'contactPerson',
    label: '联系人',
    type: 'input',
    span: 8,
  },
  {
    name: 'contactPhone',
    label: '联系电话',
    type: 'input',
    span: 8,
  },
];