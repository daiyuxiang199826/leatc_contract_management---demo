import type { BudgetChange, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockBudgetChanges: BudgetChange[] = [
  {
    id: '1',
    changeNo: 'YSBG202606001',
    budgetId: '1',
    budgetNo: 'YS202605001',
    budgetName: '智慧城市建设项目预算',
    projectId: '1',
    projectName: '智慧城市建设项目',
    changeDate: '2026-06-01',
    originalAmount: 10000000,
    changeAmount: 2000000,
    afterAmount: 12000000,
    changeReason: '项目范围扩大，需增加预算',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-06-01 09:00:00',
    updatedAt: '2026-06-02 15:30:00',
  },
  {
    id: '2',
    changeNo: 'YSBG202606002',
    budgetId: '2',
    budgetNo: 'YS202605002',
    budgetName: '数据中心升级项目预算',
    projectId: '2',
    projectName: '数据中心升级项目',
    changeDate: '2026-06-05',
    originalAmount: 5000000,
    changeAmount: -500000,
    afterAmount: 4500000,
    changeReason: '设备采购成本下降，调减预算',
    attachments: [],
    status: 'pending',
    createdBy: 'developer',
    createdAt: '2026-06-05 10:00:00',
    updatedAt: '2026-06-05 10:00:00',
  },
  {
    id: '3',
    changeNo: 'YSBG202606003',
    budgetId: '3',
    budgetNo: 'YS202605003',
    budgetName: '办公环境改善项目预算',
    projectId: '3',
    projectName: '办公环境改善项目',
    changeDate: '2026-06-10',
    originalAmount: 1000000,
    changeAmount: 300000,
    afterAmount: 1300000,
    changeReason: '装修标准提升',
    attachments: [],
    status: 'draft',
    createdBy: 'test',
    createdAt: '2026-06-10 14:00:00',
    updatedAt: '2026-06-10 14:00:00',
  },
  {
    id: '4',
    changeNo: 'YSBG202606004',
    budgetId: '4',
    budgetNo: 'YS202605004',
    budgetName: '企业管理系统开发预算',
    projectId: '4',
    projectName: '企业管理系统开发',
    changeDate: '2026-05-20',
    originalAmount: 3000000,
    changeAmount: 800000,
    afterAmount: 3800000,
    changeReason: '功能需求增加',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-05-20 11:00:00',
    updatedAt: '2026-05-22 16:00:00',
  },
];

// 生成变更编号
function generateChangeNo(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const num = String(mockBudgetChanges.length + 1).padStart(3, '0');
  return `YSBG${year}${month}${num}`;
}

export async function getBudgetChangeList(): Promise<ApiResponse<BudgetChange[]>> {
  await delay(500);
  return { success: true, data: mockBudgetChanges };
}

export async function getBudgetChangeById(id: string): Promise<ApiResponse<BudgetChange>> {
  await delay(300);
  const item = mockBudgetChanges.find(c => c.id === id);
  if (!item) throw new Error('预算变更单不存在');
  return { success: true, data: item };
}

export async function createBudgetChange(data: Partial<BudgetChange>): Promise<ApiResponse<BudgetChange>> {
  await delay(600);
  const newItem: BudgetChange = {
    id: Math.random().toString(36).substr(2, 9),
    changeNo: data.changeNo || generateChangeNo(),
    budgetId: data.budgetId || '',
    budgetNo: data.budgetNo || '',
    budgetName: data.budgetName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    changeDate: data.changeDate || '',
    originalAmount: data.originalAmount || 0,
    changeAmount: data.changeAmount || 0,
    afterAmount: data.afterAmount || 0,
    changeReason: data.changeReason || '',
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: data.createdBy || 'admin',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockBudgetChanges.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateBudgetChange(id: string, data: Partial<BudgetChange>): Promise<ApiResponse<BudgetChange>> {
  await delay(500);
  const index = mockBudgetChanges.findIndex(c => c.id === id);
  if (index === -1) throw new Error('预算变更单不存在');
  mockBudgetChanges[index] = {
    ...mockBudgetChanges[index],
    ...data,
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  return { success: true, data: mockBudgetChanges[index], message: '更新成功' };
}

export async function deleteBudgetChange(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockBudgetChanges.findIndex(c => c.id === id);
  if (index !== -1) mockBudgetChanges.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function submitBudgetChange(id: string): Promise<ApiResponse<BudgetChange>> {
  await delay(500);
  const index = mockBudgetChanges.findIndex(c => c.id === id);
  if (index === -1) throw new Error('预算变更单不存在');
  mockBudgetChanges[index].status = 'pending';
  mockBudgetChanges[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return { success: true, data: mockBudgetChanges[index], message: '提交成功' };
}
