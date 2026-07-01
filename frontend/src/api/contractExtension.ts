import type { ContractExtension, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockContractExtensions: ContractExtension[] = [
  {
    id: '1',
    extensionNo: 'SY202606001',
    contractId: '1',
    contractNo: 'HT202605001',
    contractName: '智慧城市建设项目采购合同',
    extensionDate: '2026-06-01',
    extensionReason: '因疫情管控导致项目停工，需顺延合同期限',
    originalEndDate: '2026-12-31',
    extensionDays: 30,
    newEndDate: '2027-01-30',
    affectPaymentPlan: true,
    paymentPlanRemark: '付款节点相应顺延30天',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-06-01 09:00:00',
    updatedAt: '2026-06-02 15:30:00',
  },
  {
    id: '2',
    extensionNo: 'SY202606002',
    contractId: '2',
    contractNo: 'HT202605002',
    contractName: '数据中心运维服务合同',
    extensionDate: '2026-06-05',
    extensionReason: '设备到货延迟，需顺延服务启动时间',
    originalEndDate: '2026-06-30',
    extensionDays: 15,
    newEndDate: '2026-07-15',
    affectPaymentPlan: false,
    attachments: [],
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-06-05 10:00:00',
    updatedAt: '2026-06-05 10:00:00',
  },
  {
    id: '3',
    extensionNo: 'SY202606003',
    contractId: '3',
    contractNo: 'HT202605003',
    contractName: '办公设备租赁合同',
    extensionDate: '2026-06-10',
    extensionReason: '装修延期，需顺延租赁开始时间',
    originalEndDate: '2026-09-30',
    extensionDays: 20,
    newEndDate: '2026-10-20',
    affectPaymentPlan: true,
    paymentPlanRemark: '租金起算日顺延',
    attachments: [],
    status: 'draft',
    createdBy: 'test',
    createdAt: '2026-06-10 14:00:00',
    updatedAt: '2026-06-10 14:00:00',
  },
];

// 生成顺延编号
function generateExtensionNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractExtensions.length + 1).padStart(3, '0');
  return `SY${year}${month}${num}`;
}

export async function getContractExtensionList(): Promise<ApiResponse<ContractExtension[]>> {
  await delay(500);
  return { success: true, data: mockContractExtensions };
}

export async function getContractExtensionById(id: string): Promise<ApiResponse<ContractExtension>> {
  await delay(300);
  const item = mockContractExtensions.find(c => c.id === id);
  if (!item) throw new Error('顺延单不存在');
  return { success: true, data: item };
}

export async function createContractExtension(data: Partial<ContractExtension>): Promise<ApiResponse<ContractExtension>> {
  await delay(600);
  const newItem: ContractExtension = {
    id: Math.random().toString(36).substr(2, 9),
    extensionNo: data.extensionNo || generateExtensionNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    extensionDate: data.extensionDate || '',
    extensionReason: data.extensionReason || '',
    originalEndDate: data.originalEndDate || '',
    extensionDays: data.extensionDays || 0,
    newEndDate: data.newEndDate || '',
    affectPaymentPlan: data.affectPaymentPlan ?? false,
    paymentPlanRemark: data.paymentPlanRemark,
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractExtensions.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractExtension(id: string, data: Partial<ContractExtension>): Promise<ApiResponse<ContractExtension>> {
  await delay(500);
  const index = mockContractExtensions.findIndex(c => c.id === id);
  if (index === -1) throw new Error('顺延单不存在');
  mockContractExtensions[index] = {
    ...mockContractExtensions[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractExtensions[index], message: '更新成功' };
}

export async function deleteContractExtension(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractExtensions.findIndex(c => c.id === id);
  if (index !== -1) mockContractExtensions.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractExtension(id: string): Promise<ApiResponse<ContractExtension>> {
  await delay(500);
  const index = mockContractExtensions.findIndex(c => c.id === id);
  if (index === -1) throw new Error('顺延单不存在');
  mockContractExtensions[index].status = 'pending';
  mockContractExtensions[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractExtensions[index], message: '提交成功' };
}
