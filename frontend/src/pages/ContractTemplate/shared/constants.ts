// 合同类型颜色映射
export const CONTRACT_TYPE_COLOR: Record<string, string> = {
  '采购合同': 'blue',
  '服务合同': 'green',
  '租赁合同': 'orange',
  '劳动合同': 'purple',
  '工程合同': 'red',
  '其他': 'default',
};

// 合同变量列表
export const VARIABLES = [
  { key: '{{合同编号}}', label: '合同编号' },
  { key: '{{合同名称}}', label: '合同名称' },
  { key: '{{甲方名称}}', label: '甲方名称' },
  { key: '{{乙方名称}}', label: '乙方名称' },
  { key: '{{丙方名称}}', label: '丙方名称' },
  { key: '{{合同金额}}', label: '合同金额' },
  { key: '{{签订日期}}', label: '签订日期' },
  { key: '{{生效日期}}', label: '生效日期' },
  { key: '{{终止日期}}', label: '终止日期' },
];

// 弹窗模式类型
export type ModalMode = 'create' | 'edit' | 'view';

// 合同类型选项
export const CONTRACT_TYPE_OPTIONS = [
  { label: '采购合同', value: '采购合同' },
  { label: '服务合同', value: '服务合同' },
  { label: '租赁合同', value: '租赁合同' },
  { label: '劳动合同', value: '劳动合同' },
  { label: '工程合同', value: '工程合同' },
  { label: '其他', value: '其他' },
];

// 状态选项
export const STATUS_OPTIONS = [
  { label: '启用', value: 'enabled' },
  { label: '停用', value: 'disabled' },
];
