import type { PaymentPlan, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockPaymentPlans: PaymentPlan[] = [
  {
    id: '1',
    planNo: 'FKJH202606001',
    contractId: '10',
    contractNo: 'HT202605010',
    contractName: '服务器设备采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 8000000,
    changedAmount: 8500000,
    totalPlanAmount: 8500000,
    periodCount: 3,
    details: [
      { id: '1-1', period: 1, milestone: '签订合同后', planAmount: 2550000, planDate: '2026-07-01', remark: '首付款30%', paidAmount: 2550000, paymentStatus: 'paid' },
      { id: '1-2', period: 2, milestone: '设备到货验收', planAmount: 4250000, planDate: '2026-09-01', remark: '进度款50%', paidAmount: 2000000, paymentStatus: 'paying' },
      { id: '1-3', period: 3, milestone: '验收合格后', planAmount: 1700000, planDate: '2026-12-01', remark: '尾款20%', paidAmount: 0, paymentStatus: 'pending' },
    ],
    remark: '按设备交付进度分期付款',
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2026-06-01 10:00:00',
    updatedAt: '2026-06-01 10:00:00',
  },
  {
    id: '2',
    planNo: 'FKJH202606002',
    contractId: '11',
    contractNo: 'HT202605011',
    contractName: '软件开发服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 6000000,
    changedAmount: 5800000,
    totalPlanAmount: 5800000,
    periodCount: 4,
    details: [
      { id: '2-1', period: 1, milestone: '项目启动', planAmount: 1450000, planDate: '2026-06-15', paidAmount: 1450000, paymentStatus: 'paid' },
      { id: '2-2', period: 2, milestone: '需求确认', planAmount: 1450000, planDate: '2026-08-15', paidAmount: 0, paymentStatus: 'pending' },
      { id: '2-3', period: 3, milestone: '开发完成', planAmount: 1450000, planDate: '2026-11-15', paidAmount: 0, paymentStatus: 'pending' },
      { id: '2-4', period: 4, milestone: '验收通过', planAmount: 1450000, planDate: '2027-02-15', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'approved',
    createdBy: 'developer',
    createdAt: '2026-06-02 14:00:00',
    updatedAt: '2026-06-02 14:00:00',
  },
  {
    id: '3',
    planNo: 'FKJH202606003',
    contractId: '12',
    contractNo: 'HT202605012',
    contractName: '办公场地租赁合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    signAmount: 1200000,
    changedAmount: 1200000,
    totalPlanAmount: 1200000,
    periodCount: 2,
    details: [
      { id: '3-1', period: 1, milestone: '签订合同后', planAmount: 600000, planDate: '2026-06-20', paidAmount: 0, paymentStatus: 'pending' },
      { id: '3-2', period: 2, milestone: '半年后', planAmount: 600000, planDate: '2026-12-20', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'draft',
    createdBy: 'test',
    createdAt: '2026-06-05 09:00:00',
    updatedAt: '2026-06-05 09:00:00',
  },
  {
    id: '4',
    planNo: 'FKJH202606004',
    contractId: '13',
    contractNo: 'HT202605013',
    contractName: '网络设备维护合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 2000000,
    changedAmount: 2000000,
    totalPlanAmount: 2000000,
    periodCount: 4,
    details: [
      { id: '4-1', period: 1, milestone: '合同签订', planAmount: 500000, planDate: '2026-07-01', paidAmount: 500000, paymentStatus: 'paid' },
      { id: '4-2', period: 2, milestone: '一季度维护', planAmount: 500000, planDate: '2026-10-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '4-3', period: 3, milestone: '二季度维护', planAmount: 500000, planDate: '2027-01-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '4-4', period: 4, milestone: '年度验收', planAmount: 500000, planDate: '2027-04-01', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2026-06-03 11:00:00',
    updatedAt: '2026-06-03 11:00:00',
  },
  {
    id: '5',
    planNo: 'FKJH202606005',
    contractId: '14',
    contractNo: 'HT202605014',
    contractName: '云服务采购合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 3600000,
    changedAmount: 3600000,
    totalPlanAmount: 3600000,
    periodCount: 12,
    details: Array.from({ length: 12 }, (_, i) => ({
      id: `5-${i + 1}`,
      period: i + 1,
      milestone: `第${i + 1}月服务费`,
      planAmount: 300000,
      planDate: `2026-${String(i + 7).padStart(2, '0')}-01`,
      paidAmount: i < 3 ? 300000 : 0,
      paymentStatus: i < 3 ? 'paid' : 'pending' as const,
    })),
    status: 'approved',
    createdBy: 'developer',
    createdAt: '2026-06-04 09:30:00',
    updatedAt: '2026-06-04 09:30:00',
  },
  {
    id: '6',
    planNo: 'FKJH202606006',
    contractId: '15',
    contractNo: 'HT202605015',
    contractName: '安全系统建设合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    signAmount: 5000000,
    changedAmount: 5200000,
    totalPlanAmount: 5200000,
    periodCount: 3,
    details: [
      { id: '6-1', period: 1, milestone: '方案设计完成', planAmount: 1040000, planDate: '2026-07-15', paidAmount: 1040000, paymentStatus: 'paid' },
      { id: '6-2', period: 2, milestone: '设备安装调试', planAmount: 3120000, planDate: '2026-10-15', paidAmount: 1500000, paymentStatus: 'paying' },
      { id: '6-3', period: 3, milestone: '系统验收', planAmount: 1040000, planDate: '2026-12-15', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'approved',
    createdBy: 'test',
    createdAt: '2026-06-06 10:00:00',
    updatedAt: '2026-06-06 10:00:00',
  },
  {
    id: '7',
    planNo: 'FKJH202606007',
    contractId: '16',
    contractNo: 'HT202605016',
    contractName: '培训服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 800000,
    changedAmount: 800000,
    totalPlanAmount: 800000,
    periodCount: 2,
    details: [
      { id: '7-1', period: 1, milestone: '首期培训', planAmount: 400000, planDate: '2026-08-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '7-2', period: 2, milestone: '二期培训', planAmount: 400000, planDate: '2026-11-01', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'pending',
    createdBy: 'admin',
    createdAt: '2026-06-07 14:00:00',
    updatedAt: '2026-06-07 14:00:00',
  },
  {
    id: '11',
    planNo: 'FKJH202606011',
    contractId: '20',
    contractNo: 'HT202605020',
    contractName: '数据分析平台建设合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 2800000,
    changedAmount: 2800000,
    totalPlanAmount: 2800000,
    periodCount: 3,
    details: [
      { id: '11-1', period: 1, milestone: '平台设计', planAmount: 560000, planDate: '2026-07-15', paidAmount: 0, paymentStatus: 'pending' },
      { id: '11-2', period: 2, milestone: '平台开发', planAmount: 1680000, planDate: '2026-10-15', paidAmount: 0, paymentStatus: 'pending' },
      { id: '11-3', period: 3, milestone: '平台上线', planAmount: 560000, planDate: '2026-12-15', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-06-11 09:00:00',
    updatedAt: '2026-06-11 09:00:00',
  },
  {
    id: '12',
    planNo: 'FKJH202606012',
    contractId: '21',
    contractNo: 'HT202605021',
    contractName: '网络安全加固合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 1200000,
    changedAmount: 1200000,
    totalPlanAmount: 1200000,
    periodCount: 2,
    details: [
      { id: '12-1', period: 1, milestone: '安全评估', planAmount: 600000, planDate: '2026-08-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '12-2', period: 2, milestone: '加固实施', planAmount: 600000, planDate: '2026-10-01', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'pending',
    createdBy: 'admin',
    createdAt: '2026-06-12 10:30:00',
    updatedAt: '2026-06-12 10:30:00',
  },
  {
    id: '13',
    planNo: 'FKJH202606013',
    contractId: '22',
    contractNo: 'HT202605022',
    contractName: '运维支持服务合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    signAmount: 960000,
    changedAmount: 960000,
    totalPlanAmount: 960000,
    periodCount: 4,
    details: [
      { id: '13-1', period: 1, milestone: '首季度运维', planAmount: 240000, planDate: '2026-09-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '13-2', period: 2, milestone: '二季度运维', planAmount: 240000, planDate: '2026-12-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '13-3', period: 3, milestone: '三季度运维', planAmount: 240000, planDate: '2027-03-01', paidAmount: 0, paymentStatus: 'pending' },
      { id: '13-4', period: 4, milestone: '四季度运维', planAmount: 240000, planDate: '2027-06-01', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'pending',
    createdBy: 'test',
    createdAt: '2026-06-12 14:00:00',
    updatedAt: '2026-06-12 14:00:00',
  },
  {
    id: '14',
    planNo: 'FKJH202606014',
    contractId: '23',
    contractNo: 'HT202605023',
    contractName: '视频会议系统采购合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 650000,
    changedAmount: 650000,
    totalPlanAmount: 650000,
    periodCount: 1,
    details: [
      { id: '14-1', period: 1, milestone: '设备交付安装', planAmount: 650000, planDate: '2026-07-25', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'pending',
    createdBy: 'admin',
    createdAt: '2026-06-13 08:00:00',
    updatedAt: '2026-06-13 08:00:00',
  },
  {
    id: '8',
    planNo: 'FKJH202606008',
    contractId: '17',
    contractNo: 'HT202605017',
    contractName: '咨询服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    signAmount: 1500000,
    changedAmount: 1500000,
    totalPlanAmount: 1500000,
    periodCount: 1,
    details: [
      { id: '8-1', period: 1, milestone: '咨询报告交付', planAmount: 1500000, planDate: '2026-09-30', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'draft',
    createdBy: 'developer',
    createdAt: '2026-06-08 09:00:00',
    updatedAt: '2026-06-08 09:00:00',
  },
  {
    id: '9',
    planNo: 'FKJH202606009',
    contractId: '18',
    contractNo: 'HT202605018',
    contractName: '办公用品采购合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    signAmount: 300000,
    changedAmount: 300000,
    totalPlanAmount: 300000,
    periodCount: 1,
    details: [
      { id: '9-1', period: 1, milestone: '货物交付', planAmount: 300000, planDate: '2026-07-20', paidAmount: 300000, paymentStatus: 'paid' },
    ],
    status: 'approved',
    createdBy: 'test',
    createdAt: '2026-06-09 11:30:00',
    updatedAt: '2026-06-09 11:30:00',
  },
  {
    id: '10',
    planNo: 'FKJH202606010',
    contractId: '19',
    contractNo: 'HT202605019',
    contractName: '系统集成服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    signAmount: 4500000,
    changedAmount: 4800000,
    totalPlanAmount: 4800000,
    periodCount: 5,
    details: [
      { id: '10-1', period: 1, milestone: '需求分析', planAmount: 480000, planDate: '2026-07-10', paidAmount: 480000, paymentStatus: 'paid' },
      { id: '10-2', period: 2, milestone: '系统设计', planAmount: 960000, planDate: '2026-08-20', paidAmount: 960000, paymentStatus: 'paid' },
      { id: '10-3', period: 3, milestone: '开发实施', planAmount: 1920000, planDate: '2026-11-20', paidAmount: 500000, paymentStatus: 'paying' },
      { id: '10-4', period: 4, milestone: '测试验收', planAmount: 960000, planDate: '2027-01-20', paidAmount: 0, paymentStatus: 'pending' },
      { id: '10-5', period: 5, milestone: '运维移交', planAmount: 480000, planDate: '2027-02-20', paidAmount: 0, paymentStatus: 'pending' },
    ],
    status: 'approved',
    createdBy: 'admin',
    createdAt: '2026-06-10 15:00:00',
    updatedAt: '2026-06-10 15:00:00',
  },
];

// 生成计划编号
function generatePlanNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockPaymentPlans.length + 1).padStart(3, '0');
  return `FKJH${year}${month}${num}`;
}

export async function getPaymentPlanList(): Promise<ApiResponse<PaymentPlan[]>> {
  await delay(500);
  return { success: true, data: mockPaymentPlans };
}

export async function getPaymentPlanById(id: string): Promise<ApiResponse<PaymentPlan>> {
  await delay(300);
  const item = mockPaymentPlans.find(p => p.id === id);
  if (!item) throw new Error('付款计划不存在');
  return { success: true, data: item };
}

export async function createPaymentPlan(data: Partial<PaymentPlan>): Promise<ApiResponse<PaymentPlan>> {
  await delay(600);
  const totalPlanAmount = (data.details || []).reduce((sum, d) => sum + d.planAmount, 0);
  const newItem: PaymentPlan = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    planNo: data.planNo || generatePlanNo(),
    contractId: data.contractId || '',
    contractNo: data.contractNo || '',
    contractName: data.contractName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    signAmount: data.signAmount || 0,
    changedAmount: data.changedAmount || 0,
    totalPlanAmount,
    periodCount: (data.details || []).length,
    details: data.details || [],
    remark: data.remark,
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockPaymentPlans.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updatePaymentPlan(id: string, data: Partial<PaymentPlan>): Promise<ApiResponse<PaymentPlan>> {
  await delay(500);
  const index = mockPaymentPlans.findIndex(p => p.id === id);
  if (index === -1) throw new Error('付款计划不存在');
  const totalPlanAmount = (data.details || mockPaymentPlans[index].details).reduce((sum, d) => sum + d.planAmount, 0);
  mockPaymentPlans[index] = {
    ...mockPaymentPlans[index],
    ...data,
    totalPlanAmount,
    periodCount: (data.details || mockPaymentPlans[index].details).length,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockPaymentPlans[index], message: '更新成功' };
}

export async function deletePaymentPlan(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockPaymentPlans.findIndex(p => p.id === id);
  if (index !== -1) mockPaymentPlans.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitPaymentPlan(id: string): Promise<ApiResponse<PaymentPlan>> {
  await delay(500);
  const index = mockPaymentPlans.findIndex(p => p.id === id);
  if (index === -1) throw new Error('付款计划不存在');
  mockPaymentPlans[index].status = 'pending';
  mockPaymentPlans[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockPaymentPlans[index], message: '提交成功' };
}

export async function approvePaymentPlan(id: string): Promise<ApiResponse<PaymentPlan>> {
  await delay(500);
  const index = mockPaymentPlans.findIndex(p => p.id === id);
  if (index === -1) throw new Error('付款计划不存在');
  mockPaymentPlans[index].status = 'approved';
  mockPaymentPlans[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockPaymentPlans[index], message: '审批通过' };
}
