// 招标文件模块筛选字段配置

import type { FilterFieldConfig } from '../../../../components/ListFilter';
import { STATUS_MAP, BIDDING_STATUS_MAP } from './constants';
import { BIDDING_METHOD_OPTIONS, PROCUREMENT_TYPE_OPTIONS } from '../../../../api/biddingCommon';

// 从 STATUS_MAP 生成单据状态筛选选项
const statusOptions = Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value }));

// 从 BIDDING_STATUS_MAP 生成招标状态筛选选项
const biddingStatusOptions = Object.entries(BIDDING_STATUS_MAP).map(([value, { label }]) => ({ label, value }));

// 招标文件列表筛选字段
export const documentFilterFields: FilterFieldConfig[] = [
  // 固定筛选字段
  { name: 'biddingMethod', label: '招标方式', type: 'select', options: BIDDING_METHOD_OPTIONS, fixed: true },
  { name: 'procurementType', label: '采购类型', type: 'select', options: PROCUREMENT_TYPE_OPTIONS, fixed: true },
  { name: 'status', label: '单据状态', type: 'select', options: statusOptions, fixed: true },
  // 展开筛选字段
  { name: 'hasDeposit', label: '有无保证金', type: 'select', options: [
    { label: '有', value: 'true' },
    { label: '无', value: 'false' },
  ] },
  { name: 'biddingStatus', label: '招标状态', type: 'select', options: biddingStatusOptions },
];
