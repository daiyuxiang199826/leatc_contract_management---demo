import type { ReceiptPlan, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 生成收款计划模拟数据
function generateMockReceiptPlans(): ReceiptPlan[] {
  const contracts = [
    { id: '1', no: 'HT202605001', name: '智慧城市建设项目采购合同', project: '智慧城市建设项目', signAmount: 5000000 },
    { id: '2', no: 'HT202605002', name: '数据中心运维服务合同', project: '数据中心升级项目', signAmount: 3000000 },
    { id: '3', no: 'HT202605003', name: '办公设备租赁合同', project: '办公环境改善项目', signAmount: 500000 },
    { id: '4', no: 'HT202605004', name: '软件开发外包合同', project: '数字化转型项目', signAmount: 8000000 },
    { id: '5', no: 'HT202605005', name: '网络安全服务合同', project: '信息安全项目', signAmount: 2000000 },
  ];

  const statuses: ('draft' | 'pending' | 'approved' | 'rejected')[] = ['draft', 'pending', 'approved', 'rejected'];
  const users = ['admin', 'developer', 'test', 'manager', 'finance'];

  const data: ReceiptPlan[] = [];

  for (let i = 1; i <= 20; i++) {
    const contract = contracts[(i - 1) % contracts.length];
    const status = statuses[(i - 1) % statuses.length];
    const periodCount = (i % 4) + 2; // 2-5期
    const signAmount = contract.signAmount;
    const changedAmount = signAmount * (1 + (i % 3) * 0.1); // 变更后金额
    const planAmountPerPeriod = Math.floor(changedAmount / periodCount);
    
    const details = [];
    for (let j = 1; j <= periodCount; j++) {
      const receivedAmount = j === 1 ? planAmountPerPeriod : (j === 2 ? Math.floor(planAmountPerPeriod * 0.5) : 0);
      const receiptStatus = receivedAmount === 0 ? 'pending' : (receivedAmount < planAmountPerPeriod ? 'partial' : 'received');
      details.push({
        id: `${i}-${j}`,
        period: j,
        planAmount: planAmountPerPeriod,
        planDate: `2026-${String(6 + j).padStart(2, '0')}-${String(10 + i).padStart(2, '0')}`,
        remark: j === 1 ? '首付款' : (j === periodCount ? '尾款' : '进度款'),
        receivedAmount,
        receiptStatus,
      });
    }

    data.push({
      id: String(i),
      planNo: `SKJH202606${String(i).padStart(3, '0')}`,
      contractId: contract.id,
      contractNo: contract.no,
      contractName: contract.name,
      projectId: contract.id,
      projectName: contract.project,
      signAmount,
      changedAmount: Math.floor(changedAmount),
      totalPlanAmount: planAmountPerPeriod * periodCount,
      periodCount,
      details,
      remark: `收款计划备注${i}`,
      status,
      createdBy: users[(i - 1) % users.length],
      createdAt: `2026-06-${String(i).padStart(2, '0')} 10:00:00`,
      updatedAt: `2026-06-${String(i).padStart(2, '0')} 10:00:00`,
    });
  }

  return data;
}

const mockReceiptPlans = generateMockReceiptPlans();

// 生成计划编号
function generatePlanNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockReceiptPlans.length + 1).padStart(3, '0');
  return `SKJH${year}${month}${num}`;
}

export async function getReceiptPlanList(): Promise<ApiResponse<ReceiptPlan[]>> {
  await delay(500);
  return { success: true, data: mockReceiptPlans };
}

export async function getReceiptPlanById(id: string): Promise<ApiResponse<ReceiptPlan>> {
  await delay(300);
  const item = mockReceiptPlans.find(p => p.id === id);
  if (!item) throw new Error('收款计划不存在');
  return { success: true, data: item };
}

export async function createReceiptPlan(data: Partial<ReceiptPlan>): Promise<ApiResponse<ReceiptPlan>> {
  await delay(600);
  const totalPlanAmount = (data.details || []).reduce((sum, d) => sum + d.planAmount, 0);
  const newItem: ReceiptPlan = {
    id: Math.random().toString(36).substr(2, 9),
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
  mockReceiptPlans.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateReceiptPlan(id: string, data: Partial<ReceiptPlan>): Promise<ApiResponse<ReceiptPlan>> {
  await delay(500);
  const index = mockReceiptPlans.findIndex(p => p.id === id);
  if (index === -1) throw new Error('收款计划不存在');
  const totalPlanAmount = (data.details || mockReceiptPlans[index].details).reduce((sum, d) => sum + d.planAmount, 0);
  mockReceiptPlans[index] = {
    ...mockReceiptPlans[index],
    ...data,
    totalPlanAmount,
    periodCount: (data.details || mockReceiptPlans[index].details).length,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockReceiptPlans[index], message: '更新成功' };
}

export async function deleteReceiptPlan(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockReceiptPlans.findIndex(p => p.id === id);
  if (index !== -1) mockReceiptPlans.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitReceiptPlan(id: string): Promise<ApiResponse<ReceiptPlan>> {
  await delay(500);
  const index = mockReceiptPlans.findIndex(p => p.id === id);
  if (index === -1) throw new Error('收款计划不存在');
  mockReceiptPlans[index].status = 'pending';
  mockReceiptPlans[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockReceiptPlans[index], message: '提交成功' };
}

export async function approveReceiptPlan(id: string): Promise<ApiResponse<ReceiptPlan>> {
  await delay(500);
  const index = mockReceiptPlans.findIndex(p => p.id === id);
  if (index === -1) throw new Error('收款计划不存在');
  mockReceiptPlans[index].status = 'approved';
  mockReceiptPlans[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockReceiptPlans[index], message: '审批通过' };
}
