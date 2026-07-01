// 数据字典管理模块级常量

// 字典类型颜色映射
export const DICTIONARY_TYPE_COLOR: Record<string, string> = {
  flat: 'blue',
  tree: 'green',
};

// 字典状态颜色映射
export const DICTIONARY_STATUS_COLOR: Record<string, string> = {
  enabled: 'success',
  disabled: 'default',
};

// 系统内置字典分类列表
export const SYSTEM_DICTIONARY_CATEGORIES = [
  { name: '合同类型', type: 'flat', description: '合同分类字典' },
  { name: '单位类型', type: 'flat', description: '合作单位类型字典' },
  { name: '付款方式', type: 'flat', description: '付款方式字典' },
  { name: '价格类型', type: 'flat', description: '价格类型字典' },
  { name: '合同状态', type: 'flat', description: '合同状态字典' },
  { name: '保证金类型', type: 'flat', description: '保证金类型字典' },
  { name: '保证金缴纳形式', type: 'flat', description: '保证金缴纳形式字典' },
  { name: '所属行业', type: 'flat', description: '所属行业字典' },
  { name: '费用科目', type: 'tree', description: '费用科目树形字典' },
  { name: '项目结构', type: 'tree', description: '项目结构树形字典' },
];