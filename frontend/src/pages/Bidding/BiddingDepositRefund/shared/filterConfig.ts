// 投标保证金退还筛选字段配置

import type { FilterFieldConfig } from '../../../../components/ListFilter';

export const biddingDepositRefundFilterFields: FilterFieldConfig[] = [
  { name: 'biddingDocumentName', label: '招标项目', type: 'input', placeholder: '请输入', fixed: true },
  { name: 'refundStatus', label: '退还状态', type: 'select', options: [
    { label: '待退还', value: 'pending' },
    { label: '退还中', value: 'refunding' },
    { label: '已退还', value: 'refunded' },
  ], fixed: true },
];
