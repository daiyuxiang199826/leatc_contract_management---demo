import type { ContractSettlement, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockContractSettlements: ContractSettlement[] = [
  {
    id: '1',
    settlementNo: 'JS202606001',
    contractId: '10',
    contractNo: 'HT202605010',
    contractName: '服务器设备采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    accumulatedPaidAmount: 8500000,
    settlementAmount: 8500000,
    settlementDate: '2026-12-15',
    settlementDescription: '合同已全部履行完毕，最终结算金额为850万元',
    attachments: [],
    remark: '设备验收合格，合同结算完成',
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2026-12-15 10:00:00',
    updatedAt: '2026-12-15 10:00:00',
  },
  {
    id: '2',
    settlementNo: 'JS202606002',
    contractId: '11',
    contractNo: 'HT202605011',
    contractName: '软件开发服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    priceType: 'total',
    accumulatedPaidAmount: 2900000,
    settlementAmount: 2900000,
    settlementDate: '2026-12-20',
    settlementDescription: '第二期开发款结算',
    attachments: [],
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-12-20 14:00:00',
    updatedAt: '2026-12-20 14:00:00',
  },
  {
    id: '3',
    settlementNo: 'JS202606003',
    contractId: '13',
    contractNo: 'HT202605013',
    contractName: '网络设备维护合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    accumulatedPaidAmount: 2000000,
    settlementAmount: 2000000,
    settlementDate: '2027-04-30',
    settlementDescription: '年度维护服务结算完成',
    attachments: [],
    remark: '全年维护服务验收合格',
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2027-04-30 11:00:00',
    updatedAt: '2027-04-30 11:00:00',
  },
  {
    id: '4',
    settlementNo: 'JS202606004',
    contractId: '14',
    contractNo: 'HT202605014',
    contractName: '云服务采购合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    priceType: 'total',
    accumulatedPaidAmount: 1800000,
    settlementAmount: 1800000,
    settlementDate: '2027-06-30',
    settlementDescription: '半年云服务费用结算',
    attachments: [],
    status: 'approved',
    createdBy: 'developer',
    createdAt: '2027-06-30 09:00:00',
    updatedAt: '2027-06-30 09:00:00',
  },
  {
    id: '5',
    settlementNo: 'JS202606005',
    contractId: '15',
    contractNo: 'HT202605015',
    contractName: '安全系统建设合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    priceType: 'total',
    accumulatedPaidAmount: 5200000,
    settlementAmount: 5200000,
    settlementDate: '2026-12-30',
    settlementDescription: '安全系统建设验收结算',
    attachments: [],
    remark: '系统验收通过，结算完成',
    status: 'approved',
    createdBy: 'test',
    createdAt: '2026-12-30 15:00:00',
    updatedAt: '2026-12-30 15:00:00',
  },
  {
    id: '6',
    settlementNo: 'JS202606006',
    contractId: '16',
    contractNo: 'HT202605016',
    contractName: '培训服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    accumulatedPaidAmount: 800000,
    settlementAmount: 800000,
    settlementDate: '2027-01-15',
    settlementDescription: '两期培训服务全部完成结算',
    attachments: [],
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2027-01-15 10:00:00',
    updatedAt: '2027-01-15 10:00:00',
  },
  {
    id: '7',
    settlementNo: 'JS202606007',
    contractId: '17',
    contractNo: 'HT202605017',
    contractName: '咨询服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    priceType: 'total',
    accumulatedPaidAmount: 1500000,
    settlementAmount: 1500000,
    settlementDate: '2026-10-15',
    settlementDescription: '咨询报告交付结算',
    attachments: [],
    status: 'approved',
    createdBy: 'developer',
    createdAt: '2026-10-15 14:00:00',
    updatedAt: '2026-10-15 14:00:00',
  },
  {
    id: '8',
    settlementNo: 'JS202606008',
    contractId: '18',
    contractNo: 'HT202605018',
    contractName: '办公用品采购合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    priceType: 'total',
    accumulatedPaidAmount: 300000,
    settlementAmount: 300000,
    settlementDate: '2026-08-10',
    settlementDescription: '办公用品采购结算',
    attachments: [],
    status: 'approved',
    createdBy: 'test',
    createdAt: '2026-08-10 11:00:00',
    updatedAt: '2026-08-10 11:00:00',
  },
  {
    id: '9',
    settlementNo: 'JS202606009',
    contractId: '19',
    contractNo: 'HT202605019',
    contractName: '系统集成服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    accumulatedPaidAmount: 4800000,
    settlementAmount: 4800000,
    settlementDate: '2027-03-01',
    settlementDescription: '系统集成项目最终结算',
    attachments: [],
    remark: '系统运维移交完成',
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2027-03-01 16:00:00',
    updatedAt: '2027-03-01 16:00:00',
  },
  {
    id: '10',
    settlementNo: 'JS202606010',
    contractId: '12',
    contractNo: 'HT202605012',
    contractName: '办公场地租赁合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    priceType: 'total',
    accumulatedPaidAmount: 1200000,
    settlementAmount: 1200000,
    settlementDate: '2027-05-19',
    settlementDescription: '一年期租赁合同结算',
    attachments: [],
    status: 'draft',
    createdBy: 'test',
    createdAt: '2027-05-19 09:00:00',
    updatedAt: '2027-05-19 09:00:00',
  },
];

// 生成结算编号
function generateSettlementNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractSettlements.length + 1).padStart(3, '0');
  return `JS${year}${month}${num}`;
}

export async function getContractSettlementList(): Promise<ApiResponse<ContractSettlement[]>> {
  await delay(500);
  return { success: true, data: mockContractSettlements };
}

export async function getContractSettlementById(id: string): Promise<ApiResponse<ContractSettlement>> {
  await delay(300);
  const item = mockContractSettlements.find(s => s.id === id);
  if (!item) throw new Error('合同结算不存在');
  return { success: true, data: item };
}

export async function createContractSettlement(data: Partial<ContractSettlement>): Promise<ApiResponse<ContractSettlement>> {
  await delay(600);
  const newItem: ContractSettlement = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    settlementNo: data.settlementNo || generateSettlementNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    priceType: data.priceType || 'total',
    accumulatedPaidAmount: data.accumulatedPaidAmount || 0,
    settlementAmount: data.settlementAmount || 0,
    settlementDate: data.settlementDate || '',
    settlementDescription: data.settlementDescription || '',
    attachments: data.attachments || [],
    remark: data.remark,
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractSettlements.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractSettlement(id: string, data: Partial<ContractSettlement>): Promise<ApiResponse<ContractSettlement>> {
  await delay(500);
  const index = mockContractSettlements.findIndex(s => s.id === id);
  if (index === -1) throw new Error('合同结算不存在');
  mockContractSettlements[index] = {
    ...mockContractSettlements[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractSettlements[index], message: '更新成功' };
}

export async function deleteContractSettlement(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractSettlements.findIndex(s => s.id === id);
  if (index !== -1) mockContractSettlements.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractSettlement(id: string): Promise<ApiResponse<ContractSettlement>> {
  await delay(500);
  const index = mockContractSettlements.findIndex(s => s.id === id);
  if (index === -1) throw new Error('合同结算不存在');
  mockContractSettlements[index].status = 'pending';
  mockContractSettlements[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractSettlements[index], message: '提交成功' };
}

export async function approveContractSettlement(id: string): Promise<ApiResponse<ContractSettlement>> {
  await delay(500);
  const index = mockContractSettlements.findIndex(s => s.id === id);
  if (index === -1) throw new Error('合同结算不存在');
  mockContractSettlements[index].status = 'approved';
  mockContractSettlements[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractSettlements[index], message: '审批通过' };
}
