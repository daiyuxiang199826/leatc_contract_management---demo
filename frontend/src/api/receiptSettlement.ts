import type { ReceiptSettlement, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 收款合同结算数据
const mockReceiptSettlements: ReceiptSettlement[] = [
  {
    id: '1',
    settlementNo: 'SKJS202606001',
    contractId: '20',
    contractNo: 'HT202605020',
    contractName: '智慧城市项目技术服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 5000000,
    changedAmount: 5500000,
    receivedAmount: 5500000,
    uncollectedAmount: 0,
    settlementAmount: 5500000,
    settlementDifference: 0,
    settlementDate: '2026-12-15',
    uncollectedHandling: 'none',
    settlementRemark: '合同已全额收款，结算完成',
    attachments: [],
    remark: '项目验收合格，最终结算确认',
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-12-15 10:00:00',
    updatedAt: '2026-12-15 10:00:00',
  },
  {
    id: '2',
    settlementNo: 'SKJS202606002',
    contractId: '21',
    contractNo: 'HT202605021',
    contractName: '数据中心运维服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 3000000,
    changedAmount: 3000000,
    receivedAmount: 2800000,
    uncollectedAmount: 200000,
    settlementAmount: 2900000,
    settlementDifference: 100000,
    settlementDate: '2026-12-20',
    uncollectedHandling: 'abandon',
    uncollectedHandlingRemark: '客户因资金困难，经协商放弃10万元尾款',
    settlementRemark: '考虑到客户实际情况，经协商减免部分款项',
    attachments: [],
    remark: '双方协商一致，结算确认',
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-12-20 14:00:00',
    updatedAt: '2026-12-20 14:00:00',
  },
  {
    id: '3',
    settlementNo: 'SKJS202606003',
    contractId: '22',
    contractNo: 'HT202605022',
    contractName: '软件开发外包合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 8000000,
    changedAmount: 8500000,
    receivedAmount: 7500000,
    uncollectedAmount: 1000000,
    settlementAmount: 8500000,
    settlementDifference: 1000000,
    settlementDate: '2027-01-10',
    uncollectedHandling: 'continue_chase',
    uncollectedHandlingRemark: '尾款100万元将在验收后3个月内继续追收',
    settlementRemark: '项目已交付，等待客户验收确认后收取尾款',
    attachments: [],
    remark: '验收流程正在进行中',
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2027-01-10 09:00:00',
    updatedAt: '2027-01-10 09:00:00',
  },
  {
    id: '4',
    settlementNo: 'SKJS202606004',
    contractId: '23',
    contractNo: 'HT202605023',
    contractName: '系统集成服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 4000000,
    changedAmount: 4200000,
    receivedAmount: 3800000,
    uncollectedAmount: 400000,
    settlementAmount: 4000000,
    settlementDifference: 200000,
    settlementDate: '2027-02-15',
    uncollectedHandling: 'bad_debt',
    uncollectedHandlingRemark: '客户公司已破产清算，20万元尾款转为坏账处理',
    settlementRemark: '客户公司经营困难，部分款项无法收回',
    attachments: [],
    remark: '已提交财务坏账处理申请',
    status: 'draft',
    createdBy: 'developer',
    createdAt: '2027-02-15 11:00:00',
    updatedAt: '2027-02-15 11:00:00',
  },
  {
    id: '5',
    settlementNo: 'SKJS202606005',
    contractId: '24',
    contractNo: 'HT202605024',
    contractName: '网络安全服务合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    signAmount: 2000000,
    changedAmount: 2000000,
    receivedAmount: 2000000,
    uncollectedAmount: 0,
    settlementAmount: 2000000,
    settlementDifference: 0,
    settlementDate: '2026-11-30',
    uncollectedHandling: 'none',
    settlementRemark: '合同全额收款，结算完成',
    attachments: [],
    remark: '服务验收合格',
    status: 'completed',
    createdBy: 'test',
    createdAt: '2026-11-30 15:00:00',
    updatedAt: '2026-11-30 15:00:00',
  },
  {
    id: '6',
    settlementNo: 'SKJS202606006',
    contractId: '25',
    contractNo: 'HT202605025',
    contractName: '云平台建设合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 6000000,
    changedAmount: 6500000,
    receivedAmount: 6000000,
    uncollectedAmount: 500000,
    settlementAmount: 6200000,
    settlementDifference: 200000,
    settlementDate: '2027-03-20',
    uncollectedHandling: 'continue_chase',
    uncollectedHandlingRemark: '变更后增加的50万元中，30万元继续追收',
    settlementRemark: '项目变更后金额增加，部分款项待收取',
    attachments: [],
    remark: '变更审批已通过',
    status: 'pending',
    createdBy: 'admin',
    createdAt: '2027-03-20 10:00:00',
    updatedAt: '2027-03-20 10:00:00',
  },
  {
    id: '7',
    settlementNo: 'SKJS202606007',
    contractId: '26',
    contractNo: 'HT202605026',
    contractName: '培训服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 500000,
    changedAmount: 500000,
    receivedAmount: 500000,
    uncollectedAmount: 0,
    settlementAmount: 500000,
    settlementDifference: 0,
    settlementDate: '2026-09-15',
    uncollectedHandling: 'none',
    settlementRemark: '培训服务已全部完成并收款',
    attachments: [],
    remark: '培训验收合格',
    status: 'completed',
    createdBy: 'developer',
    createdAt: '2026-09-15 14:00:00',
    updatedAt: '2026-09-15 14:00:00',
  },
  {
    id: '8',
    settlementNo: 'SKJS202606008',
    contractId: '27',
    contractNo: 'HT202605027',
    contractName: '咨询服务合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    signAmount: 1000000,
    changedAmount: 1000000,
    receivedAmount: 900000,
    uncollectedAmount: 100000,
    settlementAmount: 950000,
    settlementDifference: 50000,
    settlementDate: '2027-04-10',
    uncollectedHandling: 'abandon',
    uncollectedHandlingRemark: '咨询服务尾款5万元经协商放弃',
    settlementRemark: '咨询服务已完成，部分尾款放弃',
    attachments: [],
    remark: '双方协商一致',
    status: 'draft',
    createdBy: 'test',
    createdAt: '2027-04-10 09:00:00',
    updatedAt: '2027-04-10 09:00:00',
  },
];

// 生成结算编号
function generateSettlementNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockReceiptSettlements.length + 1).padStart(4, '0');
  return `SKJS${year}${month}${num}`;
}

// 获取收款结算列表
export async function getReceiptSettlementList(): Promise<ApiResponse<ReceiptSettlement[]>> {
  await delay(500);
  return { success: true, data: mockReceiptSettlements };
}

// 获取收款结算详情
export async function getReceiptSettlementById(id: string): Promise<ApiResponse<ReceiptSettlement>> {
  await delay(300);
  const item = mockReceiptSettlements.find(s => s.id === id);
  if (!item) throw new Error('收款结算不存在');
  return { success: true, data: item };
}

// 创建收款结算
export async function createReceiptSettlement(data: Partial<ReceiptSettlement>): Promise<ApiResponse<ReceiptSettlement>> {
  await delay(600);
  const newItem: ReceiptSettlement = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    settlementNo: data.settlementNo || generateSettlementNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    signAmount: data.signAmount || 0,
    changedAmount: data.changedAmount || 0,
    receivedAmount: data.receivedAmount || 0,
    uncollectedAmount: data.uncollectedAmount || 0,
    settlementAmount: data.settlementAmount || 0,
    settlementDifference: data.settlementDifference || 0,
    settlementDate: data.settlementDate || '',
    uncollectedHandling: data.uncollectedHandling || 'none',
    uncollectedHandlingRemark: data.uncollectedHandlingRemark,
    settlementRemark: data.settlementRemark || '',
    attachments: data.attachments || [],
    remark: data.remark,
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockReceiptSettlements.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

// 更新收款结算
export async function updateReceiptSettlement(id: string, data: Partial<ReceiptSettlement>): Promise<ApiResponse<ReceiptSettlement>> {
  await delay(500);
  const index = mockReceiptSettlements.findIndex(s => s.id === id);
  if (index === -1) throw new Error('收款结算不存在');
  mockReceiptSettlements[index] = {
    ...mockReceiptSettlements[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockReceiptSettlements[index], message: '更新成功' };
}

// 删除收款结算
export async function deleteReceiptSettlement(id: string): Promise<ApiResponse<void>> {
  await delay(400);
  const index = mockReceiptSettlements.findIndex(s => s.id === id);
  if (index !== -1) mockReceiptSettlements.splice(index, 1);
  return { success: true, data: undefined, message: '删除成功' };
}

// 提交收款结算审批
export async function submitReceiptSettlement(id: string): Promise<ApiResponse<ReceiptSettlement>> {
  await delay(500);
  const index = mockReceiptSettlements.findIndex(s => s.id === id);
  if (index === -1) throw new Error('收款结算不存在');
  mockReceiptSettlements[index].status = 'pending';
  mockReceiptSettlements[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockReceiptSettlements[index], message: '提交成功' };
}

// 审批通过收款结算
export async function approveReceiptSettlement(id: string): Promise<ApiResponse<ReceiptSettlement>> {
  await delay(500);
  const index = mockReceiptSettlements.findIndex(s => s.id === id);
  if (index === -1) throw new Error('收款结算不存在');
  mockReceiptSettlements[index].status = 'completed';
  mockReceiptSettlements[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockReceiptSettlements[index], message: '审批通过' };
}