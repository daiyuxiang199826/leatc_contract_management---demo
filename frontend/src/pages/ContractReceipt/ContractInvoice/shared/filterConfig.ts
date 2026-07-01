import type { FilterField } from '../../../components/ListFilter';

export const filterFields: FilterField[] = [
  {
    name: 'companyName',
    label: '开票公司名称',
    type: 'input',
    placeholder: '请输入公司名称',
    fixed: true,
  },
  {
    name: 'invoiceDateStart',
    label: '申请时间',
    type: 'dateRange',
    placeholder: ['开始日期', '结束日期'],
    fixed: true,
  },
  {
    name: 'status',
    label: '单据状态',
    type: 'select',
    placeholder: '请选择状态',
    options: [
      { label: '草稿', value: 'draft' },
      { label: '审批中', value: 'pending' },
      { label: '已通过', value: 'approved' },
      { label: '已驳回', value: 'rejected' },
    ],
    fixed: true,
  },
];
