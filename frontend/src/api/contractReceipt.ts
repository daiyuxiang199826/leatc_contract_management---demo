import type { ContractReceipt, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 生成合同收款模拟数据
function generateMockContractReceipts(): ContractReceipt[] {
  const contracts = [
    { id: '1', no: 'HT202605001', name: '智慧城市建设项目采购合同', project: '智慧城市建设项目', signAmount: 5000000 },
    { id: '2', no: 'HT202605002', name: '数据中心运维服务合同', project: '数据中心升级项目', signAmount: 3000000 },
    { id: '3', no: 'HT202605003', name: '办公设备租赁合同', project: '办公环境改善项目', signAmount: 500000 },
    { id: '4', no: 'HT202605004', name: '软件开发外包合同', project: '数字化转型项目', signAmount: 8000000 },
    { id: '5', no: 'HT202605005', name: '网络安全服务合同', project: '信息安全项目', signAmount: 2000000 },
  ];

  const payers = [
    '智慧城市科技有限公司',
    '数据中心运维有限公司',
    '办公设备租赁有限公司',
    '软件开发外包有限公司',
    '网络安全服务有限公司',
  ];

  const receiptMethods: ('银行转账' | '承兑汇票' | '现金' | '其他')[] = ['银行转账', '承兑汇票', '现金', '其他'];
  const statuses: ('draft' | 'pending' | 'approved' | 'rejected')[] = ['draft', 'pending', 'approved', 'rejected'];
  const users = ['admin', 'developer', 'test', 'manager', 'finance'];

  const data: ContractReceipt[] = [];

  for (let i = 1; i <= 20; i++) {
    const contract = contracts[(i - 1) % contracts.length];
    const receiptMethod = receiptMethods[(i - 1) % receiptMethods.length];
    const status = statuses[(i - 1) % statuses.length];
    const signAmount = contract.signAmount;
    const changedAmount = signAmount * (1 + (i % 3) * 0.1);
    const receivedAmount = Math.floor(changedAmount / ((i % 4) + 2)); // 实收金额

    data.push({
      id: String(i),
      receiptNo: `SK202606${String(i).padStart(3, '0')}`,
      contractId: contract.id,
      contractNo: contract.no,
      contractName: contract.name,
      invoiceId: i <= 10 ? String(i) : undefined,
      invoiceNo: i <= 10 ? `KP202606${String(i).padStart(3, '0')}` : undefined,
      planDetailId: i <= 15 ? `${(i % 5) + 1}-1` : undefined,
      planPeriod: i <= 15 ? 1 : undefined,
      receivedAmount,
      receivedDate: `2026-06-${String(i).padStart(2, '0')}`,
      receiptMethod,
      receiptAccount: `622202${String(1234567890123 + i).padStart(13, '0')}`,
      payer: payers[(i - 1) % payers.length],
      attachments: [],
      remark: `收款备注${i}`,
      status,
      createdBy: users[(i - 1) % users.length],
      createdAt: `2026-06-${String(i).padStart(2, '0')} 10:00:00`,
      updatedAt: `2026-06-${String(i).padStart(2, '0')} 10:00:00`,
    });
  }

  return data;
}

const mockContractReceipts = generateMockContractReceipts();

// 生成收款编号
function generateReceiptNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractReceipts.length + 1).padStart(3, '0');
  return `SK${year}${month}${num}`;
}

export async function getContractReceiptList(): Promise<ApiResponse<ContractReceipt[]>> {
  await delay(500);
  return { success: true, data: mockContractReceipts };
}

export async function getContractReceiptById(id: string): Promise<ApiResponse<ContractReceipt>> {
  await delay(300);
  const item = mockContractReceipts.find(r => r.id === id);
  if (!item) throw new Error('收款记录不存在');
  return { success: true, data: item };
}

export async function createContractReceipt(data: Partial<ContractReceipt>): Promise<ApiResponse<ContractReceipt>> {
  await delay(600);
  const newItem: ContractReceipt = {
    id: Math.random().toString(36).substr(2, 9),
    receiptNo: data.receiptNo || generateReceiptNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    invoiceId: data.invoiceId,
    invoiceNo: data.invoiceNo,
    planDetailId: data.planDetailId,
    planPeriod: data.planPeriod,
    receivedAmount: data.receivedAmount || 0,
    receivedDate: data.receivedDate || '',
    receiptMethod: data.receiptMethod || '银行转账',
    receiptAccount: data.receiptAccount,
    payer: data.payer,
    attachments: data.attachments || [],
    remark: data.remark,
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractReceipts.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractReceipt(id: string, data: Partial<ContractReceipt>): Promise<ApiResponse<ContractReceipt>> {
  await delay(500);
  const index = mockContractReceipts.findIndex(r => r.id === id);
  if (index === -1) throw new Error('收款记录不存在');
  mockContractReceipts[index] = {
    ...mockContractReceipts[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractReceipts[index], message: '更新成功' };
}

export async function deleteContractReceipt(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractReceipts.findIndex(r => r.id === id);
  if (index !== -1) mockContractReceipts.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractReceipt(id: string): Promise<ApiResponse<ContractReceipt>> {
  await delay(500);
  const index = mockContractReceipts.findIndex(r => r.id === id);
  if (index === -1) throw new Error('收款记录不存在');
  mockContractReceipts[index].status = 'pending';
  mockContractReceipts[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractReceipts[index], message: '提交成功' };
}

export async function approveContractReceipt(id: string): Promise<ApiResponse<ContractReceipt>> {
  await delay(500);
  const index = mockContractReceipts.findIndex(r => r.id === id);
  if (index === -1) throw new Error('收款记录不存在');
  mockContractReceipts[index].status = 'approved';
  mockContractReceipts[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractReceipts[index], message: '审批通过' };
}
