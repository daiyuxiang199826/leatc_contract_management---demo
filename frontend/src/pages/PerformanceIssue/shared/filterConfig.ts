import type { FilterFieldConfig } from '@/components/ListFilter';
import { ISSUE_TYPE_OPTIONS, ISSUE_SEVERITY_OPTIONS } from './constants';

/**
 * 履约问题记录筛选配置
 */
export const filterFields: FilterFieldConfig[] = [
  {
    type: 'text',
    name: 'keyword',
    label: '问题编号/标题',
    placeholder: '请输入问题编号或标题',
  },
  {
    type: 'select',
    name: 'issueType',
    label: '问题类型',
    placeholder: '请选择问题类型',
    options: [
      { label: '全部', value: '' },
      ...ISSUE_TYPE_OPTIONS,
    ],
  },
  {
    type: 'select',
    name: 'severity',
    label: '严重程度',
    placeholder: '请选择严重程度',
    options: [
      { label: '全部', value: '' },
      ...ISSUE_SEVERITY_OPTIONS,
    ],
  },
  {
    type: 'select',
    name: 'status',
    label: '问题状态',
    placeholder: '请选择问题状态',
    options: [
      { label: '全部', value: '' },
      { label: '待处理', value: 'pending' },
      { label: '处理中', value: 'processing' },
      { label: '已解决', value: 'resolved' },
      { label: '已升级', value: 'escalated' },
    ],
  },
  {
    type: 'text',
    name: 'handler',
    label: '处理人',
    placeholder: '请输入处理人姓名',
  },
];