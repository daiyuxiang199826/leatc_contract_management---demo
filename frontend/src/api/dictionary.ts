// 数据字典管理 API（Mock 实现）

import type {
  ApiResponse,
  DictionaryCategory,
  DictionaryItem,
  DictionaryCategoryWithItems,
} from '@/types';

// Mock 延迟函数
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 字典分类数据
const mockCategories: DictionaryCategory[] = [
  { id: 'cat-1', name: '合同类型', type: 'flat', isSystem: true, description: '合同分类字典', sortOrder: 1 },
  { id: 'cat-2', name: '单位类型', type: 'flat', isSystem: true, description: '合作单位类型字典', sortOrder: 2 },
  { id: 'cat-3', name: '付款方式', type: 'flat', isSystem: true, description: '付款方式字典', sortOrder: 3 },
  { id: 'cat-4', name: '价格类型', type: 'flat', isSystem: true, description: '价格类型字典', sortOrder: 4 },
  { id: 'cat-5', name: '合同状态', type: 'flat', isSystem: true, description: '合同状态字典', sortOrder: 5 },
  { id: 'cat-6', name: '保证金类型', type: 'flat', isSystem: true, description: '保证金类型字典', sortOrder: 6 },
  { id: 'cat-7', name: '保证金缴纳形式', type: 'flat', isSystem: true, description: '保证金缴纳形式字典', sortOrder: 7 },
  { id: 'cat-8', name: '所属行业', type: 'flat', isSystem: true, description: '所属行业字典', sortOrder: 8 },
  { id: 'cat-9', name: '费用科目', type: 'tree', isSystem: true, description: '费用科目树形字典', sortOrder: 9 },
  { id: 'cat-10', name: '项目结构', type: 'tree', isSystem: true, description: '项目结构树形字典', sortOrder: 10 },
];

// Mock 字典项数据
const mockItems: DictionaryItem[] = [
  // 合同类型
  { id: 'item-1-1', categoryId: 'cat-1', name: '采购合同', value: 'purchase', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-1-2', categoryId: 'cat-1', name: '销售合同', value: 'sales', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-1-3', categoryId: 'cat-1', name: '服务合同', value: 'service', isSystem: true, status: 'enabled', sortOrder: 3 },
  { id: 'item-1-4', categoryId: 'cat-1', name: '租赁合同', value: 'lease', isSystem: true, status: 'enabled', sortOrder: 4 },
  
  // 单位类型
  { id: 'item-2-1', categoryId: 'cat-2', name: '供应商', value: 'supplier', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-2-2', categoryId: 'cat-2', name: '客户', value: 'customer', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-2-3', categoryId: 'cat-2', name: '内部单位', value: 'internal', isSystem: true, status: 'enabled', sortOrder: 3 },
  { id: 'item-2-4', categoryId: 'cat-2', name: '其他', value: 'other', isSystem: true, status: 'enabled', sortOrder: 4 },
  
  // 付款方式
  { id: 'item-3-1', categoryId: 'cat-3', name: '银行转账', value: 'bank_transfer', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-3-2', categoryId: 'cat-3', name: '承兑汇票', value: 'acceptance', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-3-3', categoryId: 'cat-3', name: '现金', value: 'cash', isSystem: true, status: 'enabled', sortOrder: 3 },
  { id: 'item-3-4', categoryId: 'cat-3', name: '其他', value: 'other', isSystem: true, status: 'enabled', sortOrder: 4 },
  
  // 价格类型
  { id: 'item-4-1', categoryId: 'cat-4', name: '总价合同', value: 'total', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-4-2', categoryId: 'cat-4', name: '单价合同', value: 'unit', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-4-3', categoryId: 'cat-4', name: '费率合同', value: 'rate', isSystem: true, status: 'enabled', sortOrder: 3 },
  
  // 合同状态
  { id: 'item-5-1', categoryId: 'cat-5', name: '起草中', value: 'drafting', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-5-2', categoryId: 'cat-5', name: '待发起', value: 'pending_approval', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-5-3', categoryId: 'cat-5', name: '草稿', value: 'draft', isSystem: true, status: 'enabled', sortOrder: 3 },
  { id: 'item-5-4', categoryId: 'cat-5', name: '审批中', value: 'pending', isSystem: true, status: 'enabled', sortOrder: 4 },
  { id: 'item-5-5', categoryId: 'cat-5', name: '已通过', value: 'approved', isSystem: true, status: 'enabled', sortOrder: 5 },
  { id: 'item-5-6', categoryId: 'cat-5', name: '已驳回', value: 'rejected', isSystem: true, status: 'enabled', sortOrder: 6 },
  { id: 'item-5-7', categoryId: 'cat-5', name: '已终止', value: 'terminated', isSystem: true, status: 'enabled', sortOrder: 7 },
  { id: 'item-5-8', categoryId: 'cat-5', name: '已完成', value: 'completed', isSystem: true, status: 'enabled', sortOrder: 8 },
  
  // 保证金类型
  { id: 'item-6-1', categoryId: 'cat-6', name: '投标保证金', value: 'bidding', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-6-2', categoryId: 'cat-6', name: '履约保证金', value: 'performance', isSystem: true, status: 'enabled', sortOrder: 2 },
  
  // 保证金缴纳形式
  { id: 'item-7-1', categoryId: 'cat-7', name: '现金', value: 'cash', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-7-2', categoryId: 'cat-7', name: '保函', value: 'guarantee', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-7-3', categoryId: 'cat-7', name: '现金+保函', value: 'cash_and_guarantee', isSystem: true, status: 'enabled', sortOrder: 3 },
  
  // 所属行业
  { id: 'item-8-1', categoryId: 'cat-8', name: '建筑业', value: 'construction', isSystem: true, status: 'enabled', sortOrder: 1 },
  { id: 'item-8-2', categoryId: 'cat-8', name: '制造业', value: 'manufacturing', isSystem: true, status: 'enabled', sortOrder: 2 },
  { id: 'item-8-3', categoryId: 'cat-8', name: '信息技术', value: 'it', isSystem: true, status: 'enabled', sortOrder: 3 },
  { id: 'item-8-4', categoryId: 'cat-8', name: '金融业', value: 'finance', isSystem: true, status: 'enabled', sortOrder: 4 },
  { id: 'item-8-5', categoryId: 'cat-8', name: '服务业', value: 'service', isSystem: true, status: 'enabled', sortOrder: 5 },
  
  // 费用科目（树形结构）
  { id: 'item-9-1', categoryId: 'cat-9', name: '工程费用', value: 'engineering', isSystem: true, status: 'enabled', sortOrder: 1, parentId: undefined },
  { id: 'item-9-2', categoryId: 'cat-9', name: '土建工程', value: 'civil', isSystem: true, status: 'enabled', sortOrder: 1, parentId: 'item-9-1' },
  { id: 'item-9-3', categoryId: 'cat-9', name: '安装工程', value: 'installation', isSystem: true, status: 'enabled', sortOrder: 2, parentId: 'item-9-1' },
  { id: 'item-9-4', categoryId: 'cat-9', name: '设备费用', value: 'equipment', isSystem: true, status: 'enabled', sortOrder: 2, parentId: undefined },
  { id: 'item-9-5', categoryId: 'cat-9', name: '采购设备', value: 'purchase', isSystem: true, status: 'enabled', sortOrder: 1, parentId: 'item-9-4' },
  { id: 'item-9-6', categoryId: 'cat-9', name: '租赁设备', value: 'rental', isSystem: true, status: 'enabled', sortOrder: 2, parentId: 'item-9-4' },
  { id: 'item-9-7', categoryId: 'cat-9', name: '管理费用', value: 'management', isSystem: true, status: 'enabled', sortOrder: 3, parentId: undefined },
  { id: 'item-9-8', categoryId: 'cat-9', name: '人工成本', value: 'labor', isSystem: true, status: 'enabled', sortOrder: 1, parentId: 'item-9-7' },
  { id: 'item-9-9', categoryId: 'cat-9', name: '办公费用', value: 'office', isSystem: true, status: 'enabled', sortOrder: 2, parentId: 'item-9-7' },
  
  // 项目结构（树形结构）
  { id: 'item-10-1', categoryId: 'cat-10', name: '一级项目', value: 'level1', isSystem: true, status: 'enabled', sortOrder: 1, parentId: undefined },
  { id: 'item-10-2', categoryId: 'cat-10', name: '二级项目A', value: 'level2a', isSystem: true, status: 'enabled', sortOrder: 1, parentId: 'item-10-1' },
  { id: 'item-10-3', categoryId: 'cat-10', name: '二级项目B', value: 'level2b', isSystem: true, status: 'enabled', sortOrder: 2, parentId: 'item-10-1' },
  { id: 'item-10-4', categoryId: 'cat-10', name: '三级项目A1', value: 'level3a1', isSystem: true, status: 'enabled', sortOrder: 1, parentId: 'item-10-2' },
  { id: 'item-10-5', categoryId: 'cat-10', name: '三级项目A2', value: 'level3a2', isSystem: true, status: 'enabled', sortOrder: 2, parentId: 'item-10-2' },
  { id: 'item-10-6', categoryId: 'cat-10', name: '三级项目B1', value: 'level3b1', isSystem: true, status: 'enabled', sortOrder: 1, parentId: 'item-10-3' },
];

// 获取字典分类列表
export async function getDictionaryCategoryList(): Promise<ApiResponse<DictionaryCategory[]>> {
  await delay(500);
  return {
    success: true,
    data: mockCategories.sort((a, b) => a.sortOrder - b.sortOrder),
  };
}

// 获取字典分类详情（含字典项）
export async function getDictionaryCategoryDetail(id: string): Promise<ApiResponse<DictionaryCategoryWithItems>> {
  await delay(500);
  const category = mockCategories.find(c => c.id === id);
  if (!category) {
    return {
      success: false,
      data: null as unknown as DictionaryCategoryWithItems,
      message: '字典分类不存在',
    };
  }
  
  const items = mockItems
    .filter(item => item.categoryId === id)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  
  return {
    success: true,
    data: { ...category, items },
  };
}

// 获取字典项列表（按分类ID）
export async function getDictionaryItemList(categoryId: string): Promise<ApiResponse<DictionaryItem[]>> {
  await delay(500);
  const items = mockItems
    .filter(item => item.categoryId === categoryId)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  
  return {
    success: true,
    data: items,
  };
}

// 创建字典项
export async function createDictionaryItem(data: Omit<DictionaryItem, 'id'>): Promise<ApiResponse<DictionaryItem>> {
  await delay(500);
  const newItem: DictionaryItem = {
    ...data,
    id: `item-${Date.now()}`,
  };
  
  mockItems.push(newItem);
  
  return {
    success: true,
    data: newItem,
  };
}

// 更新字典项
export async function updateDictionaryItem(id: string, data: Partial<DictionaryItem>): Promise<ApiResponse<DictionaryItem>> {
  await delay(500);
  const index = mockItems.findIndex(item => item.id === id);
  if (index === -1) {
    return {
      success: false,
      data: null as unknown as DictionaryItem,
      message: '字典项不存在',
    };
  }
  
  mockItems[index] = { ...mockItems[index], ...data };
  
  return {
    success: true,
    data: mockItems[index],
  };
}

// 删除字典项
export async function deleteDictionaryItem(id: string): Promise<ApiResponse<void>> {
  await delay(500);
  const index = mockItems.findIndex(item => item.id === id);
  if (index === -1) {
    return {
      success: false,
      data: undefined,
      message: '字典项不存在',
    };
  }
  
  // 系统内置字典项不可删除
  if (mockItems[index].isSystem) {
    return {
      success: false,
      data: undefined,
      message: '系统内置字典项不可删除',
    };
  }
  
  mockItems.splice(index, 1);
  
  return {
    success: true,
    data: undefined,
  };
}

// 启用/停用字典项
export async function toggleDictionaryItemStatus(id: string): Promise<ApiResponse<DictionaryItem>> {
  await delay(500);
  const index = mockItems.findIndex(item => item.id === id);
  if (index === -1) {
    return {
      success: false,
      data: null as unknown as DictionaryItem,
      message: '字典项不存在',
    };
  }
  
  mockItems[index].status = mockItems[index].status === 'enabled' ? 'disabled' : 'enabled';
  
  return {
    success: true,
    data: mockItems[index],
  };
}