// 项目管理筛选配置

import type { FilterFieldConfig } from '@/components/ListFilter';
import { PROJECT_STATUS_OPTIONS } from './constants';

// 筛选字段配置
export const filterConfig: FilterFieldConfig[] = [
  {
    name: 'keyword',
    label: '关键字',
    type: 'input',
    placeholder: '项目编号/项目名称',
    fixed: true,
  },
  {
    name: 'projectOwnerName',
    label: '项目业主',
    type: 'input',
    placeholder: '请输入项目业主名称',
  },
  {
    name: 'projectStatus',
    label: '项目状态',
    type: 'select',
    placeholder: '请选择项目状态',
    options: PROJECT_STATUS_OPTIONS,
  },
  {
    name: 'structureId',
    label: '所属项目结构',
    type: 'input',
    placeholder: '请输入项目结构名称',
  },
];