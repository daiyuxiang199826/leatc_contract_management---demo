/**
 * 合同起草模块 - 筛选字段配置
 */

import type { FilterFieldConfig } from '../../../components/ListFilter';

// 筛选字段配置
export const filterFields: FilterFieldConfig[] = [
  {
    name: 'contractType',
    label: '合同类型',
    type: 'select',
    options: [
      { value: '采购合同', label: '采购合同' },
      { value: '销售合同', label: '销售合同' },
      { value: '服务合同', label: '服务合同' },
      { value: '租赁合同', label: '租赁合同' },
      { value: '工程合同', label: '工程合同' },
    ],
    fixed: true,
  },
  {
    name: 'priceType',
    label: '价格类型',
    type: 'select',
    options: [
      { value: 'total', label: '总价合同' },
      { value: 'unit', label: '单价合同' },
      { value: 'rate', label: '费率合同' },
    ],
    fixed: true,
  },
  {
    name: 'partyName',
    label: '签约方',
    type: 'input',
    placeholder: '签约方名称',
    fixed: true,
  },
  {
    name: 'projectName',
    label: '所属项目',
    type: 'input',
    placeholder: '项目名称',
  },
];