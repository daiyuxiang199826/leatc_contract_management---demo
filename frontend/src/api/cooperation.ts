// 合作单位管理 API（Mock 实现）

import type {
  ApiResponse,
  CooperationUnit,
  BillingInfo,
  BankAccount,
} from '@/types';

// Mock 延迟函数
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 合作单位数据
const mockUnits: CooperationUnit[] = [
  {
    id: 'unit-1',
    unitNo: 'DW-2026-001',
    unitName: '北京建筑工程有限公司',
    creditCode: '91110000123456789X',
    unitType: '供应商',
    status: 'enabled',
    industry: '建筑业',
    contactPerson: '张经理',
    contactPhone: '13800138001',
    address: '北京市朝阳区建国路88号',
    remark: '长期合作供应商',
    billingInfos: [
      {
        id: 'billing-1-1',
        companyName: '北京建筑工程有限公司',
        taxNo: '91110000123456789X',
        invoiceAddress: '北京市朝阳区建国路88号',
        invoicePhone: '010-88888888',
        bankName: '中国工商银行北京分行',
        bankAccount: '1234567890123456789',
        isDefault: true,
      },
    ],
    bankAccounts: [
      {
        id: 'account-1-1',
        accountName: '北京建筑工程有限公司',
        bankName: '中国工商银行北京分行',
        bankAccount: '1234567890123456789',
        accountType: '收款账号',
        isDefault: true,
      },
      {
        id: 'account-1-2',
        accountName: '北京建筑工程有限公司',
        bankName: '中国建设银行北京分行',
        bankAccount: '9876543210987654321',
        accountType: '付款账号',
        isDefault: false,
      },
    ],
    createdBy: 'admin',
    createdAt: '2026-01-15 10:30:00',
    updatedAt: '2026-01-15 10:30:00',
  },
  {
    id: 'unit-2',
    unitNo: 'DW-2026-002',
    unitName: '上海设计研究院',
    creditCode: '91310000987654321Y',
    unitType: '客户',
    status: 'enabled',
    industry: '服务业',
    contactPerson: '李总监',
    contactPhone: '13900139002',
    address: '上海市浦东新区陆家嘴环路100号',
    remark: '重要客户',
    billingInfos: [
      {
        id: 'billing-2-1',
        companyName: '上海设计研究院',
        taxNo: '91310000987654321Y',
        invoiceAddress: '上海市浦东新区陆家嘴环路100号',
        invoicePhone: '021-66666666',
        bankName: '中国银行上海分行',
        bankAccount: '2345678901234567890',
        isDefault: true,
      },
    ],
    bankAccounts: [
      {
        id: 'account-2-1',
        accountName: '上海设计研究院',
        bankName: '中国银行上海分行',
        bankAccount: '2345678901234567890',
        accountType: '收付款均可',
        isDefault: true,
      },
    ],
    createdBy: 'admin',
    createdAt: '2026-02-20 14:20:00',
    updatedAt: '2026-02-20 14:20:00',
  },
  {
    id: 'unit-3',
    unitNo: 'DW-2026-003',
    unitName: '广州物资供应公司',
    creditCode: '91440000111111111Z',
    unitType: '供应商',
    status: 'disabled',
    industry: '批发零售',
    contactPerson: '王主管',
    contactPhone: '13700137003',
    address: '广州市天河区天河路200号',
    remark: '暂停合作',
    billingInfos: [],
    bankAccounts: [],
    createdBy: 'admin',
    createdAt: '2026-03-10 09:15:00',
    updatedAt: '2026-03-10 09:15:00',
  },
  {
    id: 'unit-4',
    unitNo: 'DW-2026-004',
    unitName: '深圳科技开发公司',
    creditCode: '91440300222222222A',
    unitType: '其他',
    status: 'enabled',
    industry: '信息技术',
    contactPerson: '陈经理',
    contactPhone: '13600136004',
    address: '深圳市南山区科技园南路50号',
    remark: '技术服务供应商',
    billingInfos: [
      {
        id: 'billing-4-1',
        companyName: '深圳科技开发公司',
        taxNo: '91440300222222222A',
        invoiceAddress: '深圳市南山区科技园南路50号',
        invoicePhone: '0755-55555555',
        bankName: '招商银行深圳分行',
        bankAccount: '3456789012345678901',
        isDefault: true,
      },
    ],
    bankAccounts: [
      {
        id: 'account-4-1',
        accountName: '深圳科技开发公司',
        bankName: '招商银行深圳分行',
        bankAccount: '3456789012345678901',
        accountType: '收款账号',
        isDefault: true,
      },
    ],
    createdBy: 'admin',
    createdAt: '2026-04-05 16:45:00',
    updatedAt: '2026-04-05 16:45:00',
  },
  {
    id: 'unit-5',
    unitNo: 'DW-2026-005',
    unitName: '杭州咨询服务中心',
    creditCode: '91330100333333333B',
    unitType: '客户',
    status: 'enabled',
    industry: '服务业',
    contactPerson: '赵主任',
    contactPhone: '13500135005',
    address: '杭州市西湖区文三路300号',
    remark: '咨询服务客户',
    billingInfos: [
      {
        id: 'billing-5-1',
        companyName: '杭州咨询服务中心',
        taxNo: '91330100333333333B',
        invoiceAddress: '杭州市西湖区文三路300号',
        invoicePhone: '0571-77777777',
        bankName: '中国农业银行杭州分行',
        bankAccount: '4567890123456789012',
        isDefault: true,
      },
    ],
    bankAccounts: [
      {
        id: 'account-5-1',
        accountName: '杭州咨询服务中心',
        bankName: '中国农业银行杭州分行',
        bankAccount: '4567890123456789012',
        accountType: '付款账号',
        isDefault: true,
      },
    ],
    createdBy: 'admin',
    createdAt: '2026-05-12 11:30:00',
    updatedAt: '2026-05-12 11:30:00',
  },
];

// 获取合作单位列表
export async function getCooperationUnitList(): Promise<ApiResponse<CooperationUnit[]>> {
  await delay(500);
  return {
    success: true,
    data: mockUnits.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  };
}

// 获取合作单位详情
export async function getCooperationUnitDetail(id: string): Promise<ApiResponse<CooperationUnit>> {
  await delay(500);
  const unit = mockUnits.find(u => u.id === id);
  if (!unit) {
    return {
      success: false,
      data: null as unknown as CooperationUnit,
      message: '合作单位不存在',
    };
  }
  
  return {
    success: true,
    data: unit,
  };
}

// 校验单位名称唯一性
export async function checkUnitNameUnique(unitName: string, excludeId?: string): Promise<ApiResponse<boolean>> {
  await delay(300);
  const exists = mockUnits.some(u => u.unitName === unitName && u.id !== excludeId);
  
  return {
    success: true,
    data: !exists, // 返回是否唯一
  };
}

// 创建合作单位
export async function createCooperationUnit(data: Omit<CooperationUnit, 'id' | 'unitNo' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<CooperationUnit>> {
  await delay(500);
  
  // 校验单位名称唯一性
  const nameExists = mockUnits.some(u => u.unitName === data.unitName);
  if (nameExists) {
    return {
      success: false,
      data: null as unknown as CooperationUnit,
      message: '单位名称已存在',
    };
  }
  
  // 生成单位编号
  const maxNo = mockUnits.reduce((max, u) => {
    const noNum = parseInt(u.unitNo.split('-')[2], 10);
    return noNum > max ? noNum : max;
  }, 0);
  const newNo = `DW-2026-${String(maxNo + 1).padStart(3, '0')}`;
  
  const newUnit: CooperationUnit = {
    ...data,
    id: `unit-${Date.now()}`,
    unitNo: newNo,
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  
  mockUnits.push(newUnit);
  
  return {
    success: true,
    data: newUnit,
  };
}

// 更新合作单位
export async function updateCooperationUnit(id: string, data: Partial<CooperationUnit>): Promise<ApiResponse<CooperationUnit>> {
  await delay(500);
  
  const index = mockUnits.findIndex(u => u.id === id);
  if (index === -1) {
    return {
      success: false,
      data: null as unknown as CooperationUnit,
      message: '合作单位不存在',
    };
  }
  
  // 校验单位名称唯一性（排除自身）
  if (data.unitName && data.unitName !== mockUnits[index].unitName) {
    const nameExists = mockUnits.some(u => u.unitName === data.unitName && u.id !== id);
    if (nameExists) {
      return {
        success: false,
        data: null as unknown as CooperationUnit,
        message: '单位名称已存在',
      };
    }
  }
  
  mockUnits[index] = {
    ...mockUnits[index],
    ...data,
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  
  return {
    success: true,
    data: mockUnits[index],
  };
}

// 删除合作单位
export async function deleteCooperationUnit(id: string): Promise<ApiResponse<void>> {
  await delay(500);
  
  const index = mockUnits.findIndex(u => u.id === id);
  if (index === -1) {
    return {
      success: false,
      data: undefined,
      message: '合作单位不存在',
    };
  }
  
  // 模拟引用检查（假设部分单位已被引用）
  const referencedUnits = ['unit-1', 'unit-2'];
  if (referencedUnits.includes(id)) {
    return {
      success: false,
      data: undefined,
      message: '该单位已被引用，不可删除',
    };
  }
  
  mockUnits.splice(index, 1);
  
  return {
    success: true,
    data: undefined,
  };
}

// 启用/禁用合作单位
export async function toggleCooperationUnitStatus(id: string): Promise<ApiResponse<CooperationUnit>> {
  await delay(500);
  
  const index = mockUnits.findIndex(u => u.id === id);
  if (index === -1) {
    return {
      success: false,
      data: null as unknown as CooperationUnit,
      message: '合作单位不存在',
    };
  }
  
  mockUnits[index].status = mockUnits[index].status === 'enabled' ? 'disabled' : 'enabled';
  mockUnits[index].updatedAt = new Date().toISOString().slice(0, 19).replace('T', ' ');
  
  return {
    success: true,
    data: mockUnits[index],
  };
}

// 更新开票信息
export async function updateBillingInfos(unitId: string, billingInfos: BillingInfo[]): Promise<ApiResponse<BillingInfo[]>> {
  await delay(500);
  
  const unit = mockUnits.find(u => u.id === unitId);
  if (!unit) {
    return {
      success: false,
      data: null as unknown as BillingInfo[],
      message: '合作单位不存在',
    };
  }
  
  unit.billingInfos = billingInfos.map(info => ({
    ...info,
    id: info.id || `billing-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  }));
  unit.updatedAt = new Date().toISOString().slice(0, 19).replace('T', ' ');
  
  return {
    success: true,
    data: unit.billingInfos,
  };
}

// 更新收付款账号
export async function updateBankAccounts(unitId: string, bankAccounts: BankAccount[]): Promise<ApiResponse<BankAccount[]>> {
  await delay(500);
  
  const unit = mockUnits.find(u => u.id === unitId);
  if (!unit) {
    return {
      success: false,
      data: null as unknown as BankAccount[],
      message: '合作单位不存在',
    };
  }
  
  unit.bankAccounts = bankAccounts.map(account => ({
    ...account,
    id: account.id || `account-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  }));
  unit.updatedAt = new Date().toISOString().slice(0, 19).replace('T', ' ');
  
  return {
    success: true,
    data: unit.bankAccounts,
  };
}