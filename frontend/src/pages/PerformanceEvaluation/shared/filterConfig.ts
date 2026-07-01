import type { FilterFieldConfig } from '@/components/ListFilter';
import { EVALUATION_RESULT_OPTIONS, RECOMMEND_OPTIONS } from './constants';

/**
 * 履约评价筛选配置
 */
export const filterFields: FilterFieldConfig[] = [
  {
    type: 'text',
    name: 'keyword',
    label: '评价编号/合同',
    placeholder: '请输入评价编号或合同名称',
  },
  {
    type: 'select',
    name: 'evaluationResult',
    label: '评价结果',
    placeholder: '请选择评价结果',
    options: [
      { label: '全部', value: '' },
      ...EVALUATION_RESULT_OPTIONS,
    ],
  },
  {
    type: 'select',
    name: 'recommendCooperation',
    label: '推荐继续合作',
    placeholder: '请选择',
    options: [
      { label: '全部', value: '' },
      ...RECOMMEND_OPTIONS,
    ],
  },
  {
    type: 'select',
    name: 'status',
    label: '单据状态',
    placeholder: '请选择单据状态',
    options: [
      { label: '全部', value: '' },
      { label: '草稿', value: 'draft' },
      { label: '审批中', value: 'pending' },
      { label: '已通过', value: 'approved' },
      { label: '已驳回', value: 'rejected' },
    ],
  },
  {
    type: 'text',
    name: 'evaluator',
    label: '评价人',
    placeholder: '请输入评价人姓名',
  },
];