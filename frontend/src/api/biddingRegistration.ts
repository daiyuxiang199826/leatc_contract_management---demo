import type { ApiResponse, BiddingRegistration } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).substring(2, 9);
const generateNo = (prefix: string) => `${prefix}${new Date().toISOString().slice(0, 7).replace('-', '')}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;

const projectNames = [
  '城市道路改造工程', '污水处理厂建设项目', '学校教学楼新建工程', '医院门诊楼改造', '公园景观提升工程',
  '市政管网改造项目', '体育场馆建设工程', '图书馆扩建工程', '桥梁加固工程', '老旧小区改造项目',
  '办公楼装修工程', '数据中心建设项目', '消防系统升级工程', '电梯更换项目', '停车场建设工程',
  '绿化景观工程', '河道整治工程', '路灯改造工程', '垃圾分类设施采购', '智慧城市建设项目',
];

const unitNames = [
  '中建集团有限公司', '中铁工程股份有限公司', '某市政工程公司', '华建建设集团', '城建工程公司',
  '安装工程公司', '装饰工程公司', '基础工程公司', '钢结构工程公司', '幕墙工程公司',
  '机电工程公司', '水利工程公司', '路桥工程公司', '隧道工程公司', '岩土工程公司',
  '设计院有限公司', '监理咨询公司', '勘察设计公司', '检测认证公司', '造价咨询公司',
];

const statuses: Array<'draft' | 'pending' | 'approved' | 'rejected'> = ['draft', 'pending', 'approved', 'rejected'];
const submitMethods: Array<'现场递交' | '邮递' | '网络提交'> = ['现场递交', '邮递', '网络提交'];
const paymentForms: Array<'现金' | '保函' | '现金+保函'> = ['现金', '保函', '现金+保函'];

function generateMockRegistrations(): BiddingRegistration[] {
  const items: BiddingRegistration[] = [];
  for (let i = 0; i < 20; i++) {
    const hasDeposit = Math.random() > 0.3;
    const unitCount = Math.floor(Math.random() * 5) + 2;
    const units = [];
    for (let j = 0; j < unitCount; j++) {
      units.push({
        id: `${i + 1}-${j + 1}`,
        unitId: String((i + j) % 20 + 1),
        unitName: unitNames[(i + j) % 20],
        submitMethod: submitMethods[j % 3],
        submitDate: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
        paymentForm: hasDeposit ? paymentForms[j % 3] : undefined,
        paymentAmount: hasDeposit ? Math.floor(Math.random() * 500000) + 100000 : undefined,
      });
    }
    items.push({
      id: String(i + 1),
      registrationNo: `BM20260${String(i + 1).padStart(3, '0')}`,
      biddingDocumentId: String((i % 20) + 1),
      biddingDocumentName: `${projectNames[i % 20]}招标文件`,
      projectId: String((i % 20) + 1),
      projectName: projectNames[i % 20],
      hasDeposit,
      units,
      status: i < 5 ? 'approved' : statuses[i % 4],
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 16:00:00`,
    });
  }
  return items;
}

let mockRegistrations: BiddingRegistration[] = generateMockRegistrations();

export async function getBiddingRegistrationList(): Promise<ApiResponse<BiddingRegistration[]>> {
  await delay(500);
  return { success: true, data: [...mockRegistrations] };
}

export async function createBiddingRegistration(data: Partial<BiddingRegistration>): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const newItem: BiddingRegistration = {
    id: generateId(),
    registrationNo: data.registrationNo || generateNo('BM'),
    biddingDocumentId: data.biddingDocumentId || '',
    biddingDocumentName: data.biddingDocumentName || '',
    projectId: data.projectId || '',
    projectName: data.projectName || '',
    hasDeposit: data.hasDeposit ?? false,
    units: data.units || [],
    status: 'draft',
    createdBy: 'admin',
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  mockRegistrations.unshift(newItem);
  return { success: true, data: newItem };
}

export async function updateBiddingRegistration(id: string, data: Partial<BiddingRegistration>): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const index = mockRegistrations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingRegistration, message: '未找到记录' };
  mockRegistrations[index] = { ...mockRegistrations[index], ...data };
  return { success: true, data: mockRegistrations[index] };
}

export async function deleteBiddingRegistration(id: string): Promise<ApiResponse<null>> {
  await delay(300);
  mockRegistrations = mockRegistrations.filter(d => d.id !== id);
  return { success: true, data: null };
}

export async function getBiddingRegistrationDetail(id: string): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const item = mockRegistrations.find(d => d.id === id);
  if (!item) return { success: false, data: null as unknown as BiddingRegistration, message: '未找到记录' };
  return { success: true, data: item };
}

export async function submitBiddingRegistration(id: string): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const index = mockRegistrations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingRegistration, message: '未找到记录' };
  mockRegistrations[index].status = 'pending';
  return { success: true, data: mockRegistrations[index] };
}

export async function approveBiddingRegistration(id: string): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const index = mockRegistrations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingRegistration, message: '未找到记录' };
  mockRegistrations[index].status = 'approved';
  return { success: true, data: mockRegistrations[index] };
}

export async function rejectBiddingRegistration(id: string): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const index = mockRegistrations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingRegistration, message: '未找到记录' };
  mockRegistrations[index].status = 'rejected';
  return { success: true, data: mockRegistrations[index] };
}

export async function withdrawBiddingRegistration(id: string): Promise<ApiResponse<BiddingRegistration>> {
  await delay(500);
  const index = mockRegistrations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingRegistration, message: '未找到记录' };
  mockRegistrations[index].status = 'withdrawn';
  return { success: true, data: mockRegistrations[index] };
}
