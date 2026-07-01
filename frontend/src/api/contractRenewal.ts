import type { ContractRenewal, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockContractRenewals: ContractRenewal[] = [
  {
    id: '1',
    renewalNo: 'XQ202606001',
    contractId: '1',
    contractNo: 'HT202605001',
    contractName: '智慧城市建设项目采购合同',
    renewalDate: '2026-06-01',
    renewalType: 'manual',
    originalEndDate: '2026-12-31',
    renewalPeriod: 12,
    renewalUnit: 'month',
    newEndDate: '2027-12-31',
    renewalRemark: '项目进展顺利，双方同意续签一年',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-06-01 09:00:00',
    updatedAt: '2026-06-02 15:30:00',
  },
  {
    id: '2',
    renewalNo: 'XQ202606002',
    contractId: '2',
    contractNo: 'HT202605002',
    contractName: '数据中心运维服务合同',
    renewalDate: '2026-06-05',
    renewalType: 'auto',
    originalEndDate: '2026-06-30',
    renewalPeriod: 1,
    renewalUnit: 'year',
    newEndDate: '2027-06-30',
    renewalRemark: '自动续签条款触发',
    attachments: [],
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-06-05 10:00:00',
    updatedAt: '2026-06-05 10:00:00',
  },
  {
    id: '3',
    renewalNo: 'XQ202606003',
    contractId: '3',
    contractNo: 'HT202605003',
    contractName: '办公设备租赁合同',
    renewalDate: '2026-06-10',
    renewalType: 'manual',
    originalEndDate: '2026-09-30',
    renewalPeriod: 6,
    renewalUnit: 'month',
    newEndDate: '2027-03-31',
    renewalRemark: '',
    attachments: [],
    status: 'draft',
    createdBy: 'test',
    createdAt: '2026-06-10 14:00:00',
    updatedAt: '2026-06-10 14:00:00',
  },
];

// 生成续签编号
function generateRenewalNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractRenewals.length + 1).padStart(3, '0');
  return `XQ${year}${month}${num}`;
}

export async function getContractRenewalList(): Promise<ApiResponse<ContractRenewal[]>> {
  await delay(500);
  return { success: true, data: mockContractRenewals };
}

export async function getContractRenewalById(id: string): Promise<ApiResponse<ContractRenewal>> {
  await delay(300);
  const item = mockContractRenewals.find(c => c.id === id);
  if (!item) throw new Error('续签单不存在');
  return { success: true, data: item };
}

export async function createContractRenewal(data: Partial<ContractRenewal>): Promise<ApiResponse<ContractRenewal>> {
  await delay(600);
  const newItem: ContractRenewal = {
    id: Math.random().toString(36).substr(2, 9),
    renewalNo: data.renewalNo || generateRenewalNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    renewalDate: data.renewalDate || '',
    renewalType: data.renewalType || 'manual',
    originalEndDate: data.originalEndDate || '',
    renewalPeriod: data.renewalPeriod || 0,
    renewalUnit: data.renewalUnit || 'month',
    newEndDate: data.newEndDate || '',
    renewalRemark: data.renewalRemark,
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractRenewals.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractRenewal(id: string, data: Partial<ContractRenewal>): Promise<ApiResponse<ContractRenewal>> {
  await delay(500);
  const index = mockContractRenewals.findIndex(c => c.id === id);
  if (index === -1) throw new Error('续签单不存在');
  mockContractRenewals[index] = {
    ...mockContractRenewals[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractRenewals[index], message: '更新成功' };
}

export async function deleteContractRenewal(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractRenewals.findIndex(c => c.id === id);
  if (index !== -1) mockContractRenewals.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractRenewal(id: string): Promise<ApiResponse<ContractRenewal>> {
  await delay(500);
  const index = mockContractRenewals.findIndex(c => c.id === id);
  if (index === -1) throw new Error('续签单不存在');
  mockContractRenewals[index].status = 'pending';
  mockContractRenewals[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractRenewals[index], message: '提交成功' };
}
