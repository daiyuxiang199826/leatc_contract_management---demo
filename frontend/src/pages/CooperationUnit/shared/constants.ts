// 合作单位管理模块级常量

// 单位类型颜色映射
export const UNIT_TYPE_COLOR: Record<string, string> = {
  '供应商': 'blue',
  '客户': 'green',
  '内部单位': 'orange',
  '其他': 'default',
};

// 单位状态颜色映射
export const UNIT_STATUS_COLOR: Record<string, string> = {
  enabled: 'success',
  disabled: 'default',
};

// 单位类型选项列表
export const UNIT_TYPE_OPTIONS = [
  { label: '供应商', value: '供应商' },
  { label: '客户', value: '客户' },
  { label: '内部单位', value: '内部单位' },
  { label: '其他', value: '其他' },
];

// 单位状态选项列表
export const UNIT_STATUS_OPTIONS = [
  { label: '启用', value: 'enabled' },
  { label: '禁用', value: 'disabled' },
];

// 账号类型选项列表
export const ACCOUNT_TYPE_OPTIONS = [
  { label: '收款账号', value: '收款账号' },
  { label: '付款账号', value: '付款账号' },
  { label: '收付款均可', value: '收付款均可' },
];

// 所属行业选项列表
export const INDUSTRY_OPTIONS = [
  { label: '建筑业', value: '建筑业' },
  { label: '制造业', value: '制造业' },
  { label: '信息技术', value: '信息技术' },
  { label: '金融业', value: '金融业' },
  { label: '服务业', value: '服务业' },
  { label: '批发零售', value: '批发零售' },
  { label: '其他', value: '其他' },
];