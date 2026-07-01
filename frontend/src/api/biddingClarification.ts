import type { ApiResponse, BiddingClarification } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).substring(2, 9);
const generateNo = (prefix: string) => `${prefix}${new Date().toISOString().slice(0, 7).replace('-', '')}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;

const projectNames = [
  '城市道路改造工程', '污水处理厂建设项目', '学校教学楼新建工程', '医院门诊楼改造', '公园景观提升工程',
  '市政管网改造项目', '体育场馆建设工程', '图书馆扩建工程', '桥梁加固工程', '老旧小区改造项目',
  '办公楼装修工程', '数据中心建设项目', '消防系统升级工程', '电梯更换项目', '停车场建设工程',
  '绿化景观工程', '河道整治工程', '路灯改造工程', '垃圾分类设施采购', '智慧城市建设项目',
];

const statuses: Array<'draft' | 'pending' | 'approved' | 'rejected'> = ['draft', 'pending', 'approved', 'rejected'];

function generateMockClarifications(): BiddingClarification[] {
  const items: BiddingClarification[] = [];
  for (let i = 0; i < 20; i++) {
    items.push({
      id: String(i + 1),
      documentNo: `CL20260${String(i + 1).padStart(3, '0')}`,
      documentName: `${projectNames[i % 20]}答疑补遗文件`,
      biddingDocumentId: String((i % 20) + 1),
      biddingDocumentName: `${projectNames[i % 20]}招标文件`,
      projectId: String((i % 20) + 1),
      projectName: projectNames[i % 20],
      publishDate: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      content: `关于${projectNames[i % 20]}招标文件的答疑补遗说明，请各投标人注意查收。`,
      attachments: [],
      status: i < 5 ? 'approved' : statuses[i % 4],
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 14:00:00`,
    });
  }
  return items;
}

let mockClarifications: BiddingClarification[] = generateMockClarifications();

export async function getBiddingClarificationList(): Promise<ApiResponse<BiddingClarification[]>> {
  await delay(500);
  return { success: true, data: [...mockClarifications] };
}

export async function createBiddingClarification(data: Partial<BiddingClarification>): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const newItem: BiddingClarification = {
    id: generateId(),
    documentNo: data.documentNo || generateNo('CL'),
    documentName: data.documentName || '',
    biddingDocumentId: data.biddingDocumentId || '',
    biddingDocumentName: data.biddingDocumentName || '',
    projectId: data.projectId || '',
    projectName: data.projectName || '',
    publishDate: data.publishDate || '',
    content: data.content || '',
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: 'admin',
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  mockClarifications.unshift(newItem);
  return { success: true, data: newItem };
}

export async function updateBiddingClarification(id: string, data: Partial<BiddingClarification>): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const index = mockClarifications.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingClarification, message: '未找到记录' };
  mockClarifications[index] = { ...mockClarifications[index], ...data };
  return { success: true, data: mockClarifications[index] };
}

export async function deleteBiddingClarification(id: string): Promise<ApiResponse<null>> {
  await delay(300);
  mockClarifications = mockClarifications.filter(d => d.id !== id);
  return { success: true, data: null };
}

// 获取答疑补遗详情
export async function getBiddingClarificationDetail(id: string): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const item = mockClarifications.find(d => d.id === id);
  if (!item) return { success: false, data: null as unknown as BiddingClarification, message: '未找到记录' };
  return { success: true, data: item };
}

// 提交审批
export async function submitBiddingClarification(id: string): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const index = mockClarifications.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingClarification, message: '未找到记录' };
  mockClarifications[index] = { ...mockClarifications[index], status: 'pending' };
  return { success: true, data: mockClarifications[index] };
}

// 审批通过
export async function approveBiddingClarification(id: string): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const index = mockClarifications.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingClarification, message: '未找到记录' };
  mockClarifications[index] = { ...mockClarifications[index], status: 'approved' };
  return { success: true, data: mockClarifications[index] };
}

// 驳回
export async function rejectBiddingClarification(id: string): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const index = mockClarifications.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingClarification, message: '未找到记录' };
  mockClarifications[index] = { ...mockClarifications[index], status: 'rejected' };
  return { success: true, data: mockClarifications[index] };
}

// 撤回
export async function withdrawBiddingClarification(id: string): Promise<ApiResponse<BiddingClarification>> {
  await delay(500);
  const index = mockClarifications.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingClarification, message: '未找到记录' };
  mockClarifications[index] = { ...mockClarifications[index], status: 'draft' };
  return { success: true, data: mockClarifications[index] };
}
