import type { FilterField } from '../../../components/ListFilter';

export const filterFields: FilterField[] = [
  {
    name: 'payeeName',
    label: '收款方',
    type: 'input',
    placeholder: '请输入收款方名称',
    fixed: true,
  },
  {
    name: 'applicationDateStart',
    label: '申请时间',
    type: 'dateRange',
    placeholder: ['开始日期', '结束日期'],
    fixed: true,
  },
  {
    name: 'paymentStatus',
    label: '付款状态',
    type: 'select',
    placeholder: '请选择状态',
    options: [
      { label: '待支付', value: 'pending' },
      { label: '付款中', value: 'paying' },
      { label: '已支付', value: 'paid' },
      { label: '支付失败', value: 'failed' },
      { label: '退票', value: 'refunded' },
    ],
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
  },
];
