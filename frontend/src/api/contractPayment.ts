import type { ContractPayment, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockContractPayments: ContractPayment[] = [
  {
    id: '1',
    paymentNo: 'FKSQ202606001',
    contractId: '10',
    contractNo: 'HT202605010',
    contractName: '服务器设备采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    signAmount: 8000000,
    changedAmount: 8500000,
    accumulatedPaid: 4550000,
    applicationDate: '2026-06-15',
    purposeDescription: '支付第二期进度款',
    planDetailIds: ['1-2'],
    planPeriods: [2],
    payees: [
      { id: 'p1-1', payeeName: '华为技术有限公司', accountName: '华为技术有限公司', bankName: '中国工商银行深圳分行', bankAccount: '4000****1234', payAmount: 2000000, remark: '本期支付' },
    ],
    totalPayAmount: 2000000,
    paymentStatus: 'paying',
    attachments: [],
    remark: '按合同约定支付进度款',
    status: 'pending',
    createdBy: 'admin',
    createdAt: '2026-06-15 10:00:00',
    updatedAt: '2026-06-15 10:00:00',
  },
  {
    id: '2',
    paymentNo: 'FKSQ202606002',
    contractId: '11',
    contractNo: 'HT202605011',
    contractName: '软件开发服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    priceType: 'total',
    signAmount: 6000000,
    changedAmount: 5800000,
    accumulatedPaid: 1450000,
    applicationDate: '2026-06-20',
    purposeDescription: '支付第二期开发款',
    planDetailIds: ['2-2'],
    planPeriods: [2],
    payees: [
      { id: 'p2-1', payeeName: '中软国际有限公司', accountName: '中软国际有限公司', bankName: '中国建设银行北京分行', bankAccount: '5000****5678', payAmount: 1450000, remark: '' },
    ],
    totalPayAmount: 1450000,
    paymentStatus: 'pending',
    attachments: [],
    status: 'draft',
    createdBy: 'developer',
    createdAt: '2026-06-20 14:00:00',
    updatedAt: '2026-06-20 14:00:00',
  },
  {
    id: '3',
    paymentNo: 'FKSQ202606003',
    contractId: '10',
    contractNo: 'HT202605010',
    contractName: '服务器设备采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    signAmount: 8000000,
    changedAmount: 8500000,
    accumulatedPaid: 2550000,
    applicationDate: '2026-06-01',
    purposeDescription: '支付首付款',
    planDetailIds: ['1-1'],
    planPeriods: [1],
    payees: [
      { id: 'p3-1', payeeName: '华为技术有限公司', accountName: '华为技术有限公司', bankName: '中国工商银行深圳分行', bankAccount: '4000****1234', payAmount: 2550000, remark: '首付款30%' },
    ],
    totalPayAmount: 2550000,
    paymentStatus: 'paid',
    attachments: [],
    remark: '首付款已支付完成',
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2026-06-01 09:00:00',
    updatedAt: '2026-06-01 15:00:00',
  },
  {
    id: '4',
    paymentNo: 'FKSQ202606004',
    contractId: '13',
    contractNo: 'HT202605013',
    contractName: '网络设备维护合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    signAmount: 2000000,
    changedAmount: 2000000,
    accumulatedPaid: 500000,
    applicationDate: '2026-07-01',
    purposeDescription: '支付首期维护费',
    planPeriods: [1],
    payees: [
      { id: 'p4-1', payeeName: '锐捷网络股份有限公司', accountName: '锐捷网络股份有限公司', bankName: '中国银行福州分行', bankAccount: '6000****9012', payAmount: 500000, remark: '' },
    ],
    totalPayAmount: 500000,
    paymentStatus: 'paid',
    attachments: [],
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2026-07-01 10:00:00',
    updatedAt: '2026-07-01 16:00:00',
  },
  {
    id: '5',
    paymentNo: 'FKSQ202606005',
    contractId: '14',
    contractNo: 'HT202605014',
    contractName: '云服务采购合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    priceType: 'total',
    signAmount: 3600000,
    changedAmount: 3600000,
    accumulatedPaid: 900000,
    applicationDate: '2026-07-10',
    purposeDescription: '支付第1-3月云服务费',
    planPeriods: [1, 2, 3],
    payees: [
      { id: 'p5-1', payeeName: '阿里云计算有限公司', accountName: '阿里云计算有限公司', bankName: '中国工商银行杭州分行', bankAccount: '7000****3456', payAmount: 900000, remark: '季度预付' },
    ],
    totalPayAmount: 900000,
    paymentStatus: 'paid',
    attachments: [],
    status: 'approved',
    createdBy: 'developer',
    createdAt: '2026-07-10 09:00:00',
    updatedAt: '2026-07-10 14:00:00',
  },
  {
    id: '6',
    paymentNo: 'FKSQ202606006',
    contractId: '15',
    contractNo: 'HT202605015',
    contractName: '安全系统建设合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    priceType: 'total',
    signAmount: 5000000,
    changedAmount: 5200000,
    accumulatedPaid: 2540000,
    applicationDate: '2026-07-20',
    purposeDescription: '支付设备安装调试款',
    planPeriods: [2],
    payees: [
      { id: 'p6-1', payeeName: '深信服科技股份有限公司', accountName: '深信服科技股份有限公司', bankName: '招商银行深圳分行', bankAccount: '8000****7890', payAmount: 1500000, remark: '进度款' },
    ],
    totalPayAmount: 1500000,
    paymentStatus: 'paying',
    attachments: [],
    status: 'pending',
    createdBy: 'test',
    createdAt: '2026-07-20 11:00:00',
    updatedAt: '2026-07-20 11:00:00',
  },
  {
    id: '7',
    paymentNo: 'FKSQ202606007',
    contractId: '16',
    contractNo: 'HT202605016',
    contractName: '培训服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    signAmount: 800000,
    changedAmount: 800000,
    accumulatedPaid: 0,
    applicationDate: '2026-08-05',
    purposeDescription: '支付首期培训费',
    planPeriods: [1],
    payees: [
      { id: 'p7-1', payeeName: '中公教育科技股份有限公司', accountName: '中公教育科技股份有限公司', bankName: '中国建设银行北京分行', bankAccount: '9000****1234', payAmount: 400000, remark: '' },
    ],
    totalPayAmount: 400000,
    paymentStatus: 'pending',
    attachments: [],
    status: 'draft',
    createdBy: 'admin',
    createdAt: '2026-08-05 09:30:00',
    updatedAt: '2026-08-05 09:30:00',
  },
  {
    id: '8',
    paymentNo: 'FKSQ202606008',
    contractId: '17',
    contractNo: 'HT202605017',
    contractName: '咨询服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    priceType: 'total',
    signAmount: 1500000,
    changedAmount: 1500000,
    accumulatedPaid: 0,
    applicationDate: '2026-09-15',
    purposeDescription: '支付咨询费用',
    planPeriods: [1],
    payees: [
      { id: 'p8-1', payeeName: '德勤管理咨询公司', accountName: '德勤管理咨询公司', bankName: '汇丰银行上海分行', bankAccount: '1000****5678', payAmount: 1500000, remark: '一次性支付' },
    ],
    totalPayAmount: 1500000,
    paymentStatus: 'pending',
    attachments: [],
    status: 'draft',
    createdBy: 'developer',
    createdAt: '2026-09-15 14:00:00',
    updatedAt: '2026-09-15 14:00:00',
  },
  {
    id: '9',
    paymentNo: 'FKSQ202606009',
    contractId: '18',
    contractNo: 'HT202605018',
    contractName: '办公用品采购合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    priceType: 'total',
    signAmount: 300000,
    changedAmount: 300000,
    accumulatedPaid: 300000,
    applicationDate: '2026-07-25',
    purposeDescription: '支付办公用品采购款',
    planPeriods: [1],
    payees: [
      { id: 'p9-1', payeeName: '晨光文具股份有限公司', accountName: '晨光文具股份有限公司', bankName: '中国农业银行上海分行', bankAccount: '2000****9012', payAmount: 300000, remark: '' },
    ],
    totalPayAmount: 300000,
    paymentStatus: 'paid',
    attachments: [],
    status: 'approved',
    createdBy: 'test',
    createdAt: '2026-07-25 10:00:00',
    updatedAt: '2026-07-25 15:00:00',
  },
  {
    id: '10',
    paymentNo: 'FKSQ202606010',
    contractId: '19',
    contractNo: 'HT202605019',
    contractName: '系统集成服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    priceType: 'total',
    signAmount: 4500000,
    changedAmount: 4800000,
    accumulatedPaid: 1940000,
    applicationDate: '2026-08-25',
    purposeDescription: '支付开发实施进度款',
    planPeriods: [3],
    payees: [
      { id: 'p10-1', payeeName: '东软集团股份有限公司', accountName: '东软集团股份有限公司', bankName: '中国工商银行沈阳分行', bankAccount: '3000****3456', payAmount: 500000, remark: '开发进度款' },
    ],
    totalPayAmount: 500000,
    paymentStatus: 'paying',
    attachments: [],
    status: 'pending',
    createdBy: 'admin',
    createdAt: '2026-08-25 11:00:00',
    updatedAt: '2026-08-25 11:00:00',
  },
];

// 生成付款申请编号
function generatePaymentNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockContractPayments.length + 1).padStart(3, '0');
  return `FKSQ${year}${month}${num}`;
}

export async function getContractPaymentList(): Promise<ApiResponse<ContractPayment[]>> {
  await delay(500);
  return { success: true, data: mockContractPayments };
}

export async function getContractPaymentById(id: string): Promise<ApiResponse<ContractPayment>> {
  await delay(300);
  const item = mockContractPayments.find(p => p.id === id);
  if (!item) throw new Error('付款申请不存在');
  return { success: true, data: item };
}

export async function createContractPayment(data: Partial<ContractPayment>): Promise<ApiResponse<ContractPayment>> {
  await delay(600);
  const totalPayAmount = (data.payees || []).reduce((sum, p) => sum + p.payAmount, 0);
  const newItem: ContractPayment = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    paymentNo: data.paymentNo || generatePaymentNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    priceType: data.priceType || 'total',
    signAmount: data.signAmount || 0,
    changedAmount: data.changedAmount || 0,
    accumulatedPaid: data.accumulatedPaid || 0,
    applicationDate: data.applicationDate || '',
    purposeDescription: data.purposeDescription || '',
    planDetailIds: data.planDetailIds,
    planPeriods: data.planPeriods,
    payees: data.payees || [],
    totalPayAmount,
    paymentStatus: 'pending',
    attachments: data.attachments || [],
    remark: data.remark,
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockContractPayments.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractPayment(id: string, data: Partial<ContractPayment>): Promise<ApiResponse<ContractPayment>> {
  await delay(500);
  const index = mockContractPayments.findIndex(p => p.id === id);
  if (index === -1) throw new Error('付款申请不存在');
  const totalPayAmount = (data.payees || mockContractPayments[index].payees).reduce((sum, p) => sum + p.payAmount, 0);
  mockContractPayments[index] = {
    ...mockContractPayments[index],
    ...data,
    totalPayAmount,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockContractPayments[index], message: '更新成功' };
}

export async function deleteContractPayment(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockContractPayments.findIndex(p => p.id === id);
  if (index !== -1) mockContractPayments.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitContractPayment(id: string): Promise<ApiResponse<ContractPayment>> {
  await delay(500);
  const index = mockContractPayments.findIndex(p => p.id === id);
  if (index === -1) throw new Error('付款申请不存在');
  mockContractPayments[index].status = 'pending';
  mockContractPayments[index].paymentStatus = 'paying';
  mockContractPayments[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractPayments[index], message: '提交成功' };
}

export async function approveContractPayment(id: string): Promise<ApiResponse<ContractPayment>> {
  await delay(500);
  const index = mockContractPayments.findIndex(p => p.id === id);
  if (index === -1) throw new Error('付款申请不存在');
  mockContractPayments[index].status = 'approved';
  mockContractPayments[index].paymentStatus = 'paid';
  mockContractPayments[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockContractPayments[index], message: '审批通过' };
}
