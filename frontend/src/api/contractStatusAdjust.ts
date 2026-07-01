import type { ContractStatusAdjust, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockContractStatusAdjusts: ContractStatusAdjust[] = [
  {
    id: '1',
    adjustNo: 'ZT202606001',
    contractId: '1',
    contractNo: 'HT202605001',
    contractName: '智慧城市建设项目采购合同',
    adjustDate: '2026-06-01',
    currentStatus: '正常',
    newStatus: 'suspend',
    adjustReason: '项目暂停，需临时挂起合同',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-06-01 09:00:00',
    updatedAt: '2026-06-02 15:30:00',
  },
  {
    id: '2',
    adjustNo: 'ZT202606002',
    contractId: '2',
    contractNo: 'HT202605002',
    contractName: '数据中心运维服务合同',
    adjustDate: '2026-06-05',
    currentStatus: '挂起',
    newStatus: 'normal',
    adjustReason: '项目恢复，合同恢复正常执行',
    attachments: [],
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-06-05 10:00:00',
    updatedAt: '2026-06-05 10:00:00',
  },
  {
    id: '3',
    adjustNo: 'ZT202606003',
    contractId: '3',
    contractNo: 'HT202605003',
    contractName: '办公设备租赁合同',
    adjustDate: '2026-06-10',
    currentStatus: '正常',
    newStatus: 'terminate',
    adjustReason: '业务调整，提前终止合同',
    attachments: [],
    status: 'draft',
    createdBy: 'test',
    createdAt: '2026-06-10 14:00:00',
    updatedAt: '2026-06-10 14:00:00',
  },
];

// 生成调整编号
function generateAdjustNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractStatusAdjusts.length + 1).padStart(3, '0');
  return `ZT${year}${month}${num}`;
}

export async function getContractStatusAdjustList(): Promise<ApiResponse<ContractStatusAdjust[]>> {
  await delay(500);
  return { success: true, data: mockContractStatusAdjusts };
}

export async function getContractStatusAdjustById(id: string): Promise<ApiResponse<ContractStatusAdjust>> {
  await delay(300);
  const item = mockContractStatusAdjusts.find(c => c.id === id);
  if (!item) throw new Error('调整单不存在');
  return { success: true, data: item };
}

export async function createContractStatusAdjust(data: Partial<ContractStatusAdjust>): Promise<ApiResponse<ContractStatusAdjust>> {
  await delay(600);
  const newItem: ContractStatusAdjust = {
    id: Math.random().toString(36).substr(2, 9),
    adjustNo: data.adjustNo || generateAdjustNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    adjustDate: data.adjustDate || '',
    currentStatus: data.currentStatus || '正常',
    newStatus: data.newStatus || 'normal',
    adjustReason: data.adjustReason || '',
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractStatusAdjusts.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractStatusAdjust(id: string, data: Partial<ContractStatusAdjust>): Promise<ApiResponse<ContractStatusAdjust>> {
  await delay(500);
  const index = mockContractStatusAdjusts.findIndex(c => c.id === id);
  if (index === -1) throw new Error('调整单不存在');
  mockContractStatusAdjusts[index] = {
    ...mockContractStatusAdjusts[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractStatusAdjusts[index], message: '更新成功' };
}

export async function deleteContractStatusAdjust(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractStatusAdjusts.findIndex(c => c.id === id);
  if (index !== -1) mockContractStatusAdjusts.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractStatusAdjust(id: string): Promise<ApiResponse<ContractStatusAdjust>> {
  await delay(500);
  const index = mockContractStatusAdjusts.findIndex(c => c.id === id);
  if (index === -1) throw new Error('调整单不存在');
  mockContractStatusAdjusts[index].status = 'pending';
  mockContractStatusAdjusts[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractStatusAdjusts[index], message: '提交成功' };
}
