import type { ContractInvoice, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 生成合同开票模拟数据
function generateMockContractInvoices(): ContractInvoice[] {
  const contracts = [
    { id: '1', no: 'HT202605001', name: '智慧城市建设项目采购合同', project: '智慧城市建设项目', signAmount: 5000000 },
    { id: '2', no: 'HT202605002', name: '数据中心运维服务合同', project: '数据中心升级项目', signAmount: 3000000 },
    { id: '3', no: 'HT202605003', name: '办公设备租赁合同', project: '办公环境改善项目', signAmount: 500000 },
    { id: '4', no: 'HT202605004', name: '软件开发外包合同', project: '数字化转型项目', signAmount: 8000000 },
    { id: '5', no: 'HT202605005', name: '网络安全服务合同', project: '信息安全项目', signAmount: 2000000 },
  ];

  const companies = [
    { name: '智慧城市科技有限公司', taxNo: '91110000MA00XXXXX' },
    { name: '数据中心运维有限公司', taxNo: '91110000MA00YYYYY' },
    { name: '办公设备租赁有限公司', taxNo: '91110000MA00ZZZZZ' },
    { name: '软件开发外包有限公司', taxNo: '91110000MA00AAAAA' },
    { name: '网络安全服务有限公司', taxNo: '91110000MA00BBBBB' },
  ];

  const invoiceTypes: ('增值税专用发票' | '普通发票' | '电子发票' | '其他')[] = ['增值税专用发票', '普通发票', '电子发票', '其他'];
  const statuses: ('draft' | 'pending' | 'approved' | 'rejected')[] = ['draft', 'pending', 'approved', 'rejected'];
  const users = ['admin', 'developer', 'test', 'manager', 'finance'];

  const data: ContractInvoice[] = [];

  for (let i = 1; i <= 20; i++) {
    const contract = contracts[(i - 1) % contracts.length];
    const company = companies[(i - 1) % companies.length];
    const invoiceType = invoiceTypes[(i - 1) % invoiceTypes.length];
    const status = statuses[(i - 1) % statuses.length];
    const signAmount = contract.signAmount;
    const changedAmount = signAmount * (1 + (i % 3) * 0.1);
    const invoiceAmount = Math.floor(changedAmount / ((i % 3) + 2)); // 开票金额
    const taxRate = invoiceType === '增值税专用发票' ? 13 : (invoiceType === '普通发票' ? 6 : 0);
    const taxAmount = Math.floor(invoiceAmount * taxRate / 100);

    data.push({
      id: String(i),
      invoiceNo: `KP202606${String(i).padStart(3, '0')}`,
      contractId: contract.id,
      contractNo: contract.no,
      contractName: contract.name,
      projectId: contract.id,
      projectName: contract.project,
      priceType: 'total',
      signAmount,
      changedAmount: Math.floor(changedAmount),
      availableAmount: Math.floor(changedAmount) - invoiceAmount,
      invoiceDate: `2026-06-${String(i).padStart(2, '0')}`,
      invoiceType,
      invoiceAmount,
      taxRate,
      taxAmount,
      companyName: company.name,
      taxNo: company.taxNo,
      invoiceAddress: `北京市海淀区中关村大街${i}号`,
      invoicePhone: `010-${String(12345678 + i).padStart(8, '0')}`,
      bankName: '中国工商银行北京分行',
      bankAccount: `020000${String(1234567890 + i).padStart(10, '0')}`,
      attachments: [],
      remark: `开票申请备注${i}`,
      status,
      createdBy: users[(i - 1) % users.length],
      createdAt: `2026-06-${String(i).padStart(2, '0')} 10:00:00`,
      updatedAt: `2026-06-${String(i).padStart(2, '0')} 10:00:00`,
    });
  }

  return data;
}

const mockContractInvoices = generateMockContractInvoices();

// 生成开票编号
function generateInvoiceNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractInvoices.length + 1).padStart(3, '0');
  return `KP${year}${month}${num}`;
}

export async function getContractInvoiceList(): Promise<ApiResponse<ContractInvoice[]>> {
  await delay(500);
  return { success: true, data: mockContractInvoices };
}

export async function getContractInvoiceById(id: string): Promise<ApiResponse<ContractInvoice>> {
  await delay(300);
  const item = mockContractInvoices.find(i => i.id === id);
  if (!item) throw new Error('开票申请不存在');
  return { success: true, data: item };
}

export async function createContractInvoice(data: Partial<ContractInvoice>): Promise<ApiResponse<ContractInvoice>> {
  await delay(600);
  const newItem: ContractInvoice = {
    id: Math.random().toString(36).substr(2, 9),
    invoiceNo: data.invoiceNo || generateInvoiceNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    priceType: data.priceType || 'total',
    signAmount: data.signAmount || 0,
    changedAmount: data.changedAmount || 0,
    availableAmount: data.availableAmount || 0,
    invoiceDate: data.invoiceDate || '',
    invoiceType: data.invoiceType || '增值税专用发票',
    invoiceAmount: data.invoiceAmount || 0,
    taxRate: data.taxRate,
    taxAmount: data.taxAmount,
    companyName: data.companyName || '',
    taxNo: data.taxNo,
    invoiceAddress: data.invoiceAddress,
    invoicePhone: data.invoicePhone,
    bankName: data.bankName,
    bankAccount: data.bankAccount,
    attachments: data.attachments || [],
    remark: data.remark,
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractInvoices.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractInvoice(id: string, data: Partial<ContractInvoice>): Promise<ApiResponse<ContractInvoice>> {
  await delay(500);
  const index = mockContractInvoices.findIndex(i => i.id === id);
  if (index === -1) throw new Error('开票申请不存在');
  mockContractInvoices[index] = {
    ...mockContractInvoices[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractInvoices[index], message: '更新成功' };
}

export async function deleteContractInvoice(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractInvoices.findIndex(i => i.id === id);
  if (index !== -1) mockContractInvoices.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractInvoice(id: string): Promise<ApiResponse<ContractInvoice>> {
  await delay(500);
  const index = mockContractInvoices.findIndex(i => i.id === id);
  if (index === -1) throw new Error('开票申请不存在');
  mockContractInvoices[index].status = 'pending';
  mockContractInvoices[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractInvoices[index], message: '提交成功' };
}

export async function approveContractInvoice(id: string): Promise<ApiResponse<ContractInvoice>> {
  await delay(500);
  const index = mockContractInvoices.findIndex(i => i.id === id);
  if (index === -1) throw new Error('开票申请不存在');
  mockContractInvoices[index].status = 'approved';
  mockContractInvoices[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractInvoices[index], message: '审批通过' };
}
