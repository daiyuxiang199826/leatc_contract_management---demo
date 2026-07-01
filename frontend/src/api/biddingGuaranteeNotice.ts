import type { ApiResponse, GuaranteeNotice } from '../types';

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
const paymentForms: Array<'现金' | '保函' | '现金+保函'> = ['现金', '保函', '现金+保函'];

function generateMockGuaranteeNotices(): GuaranteeNotice[] {
  const items: GuaranteeNotice[] = [];
  for (let i = 0; i < 20; i++) {
    items.push({
      id: String(i + 1),
      noticeNo: `DB20260${String(i + 1).padStart(3, '0')}`,
      biddingDocumentId: String((i % 20) + 1),
      biddingDocumentName: `${projectNames[i % 20]}招标文件`,
      issueDate: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      unitId: String((i % 20) + 1),
      unitName: unitNames[i % 20],
      depositAmount: Math.floor(Math.random() * 5000000) + 100000,
      deadline: `2026-0${((i + 1) % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      paymentMethod: paymentForms[i % 3],
      remark: '请按时缴纳履约保证金。',
      attachments: [],
      status: i < 5 ? 'approved' : statuses[i % 4],
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 11:00:00`,
    });
  }
  return items;
}

let mockGuaranteeNotices: GuaranteeNotice[] = generateMockGuaranteeNotices();

export async function getBiddingGuaranteeNoticeList(): Promise<ApiResponse<GuaranteeNotice[]>> {
  await delay(500);
  return { success: true, data: [...mockGuaranteeNotices] };
}

export async function createGuaranteeNotice(data: Partial<GuaranteeNotice>): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(500);
  const newItem: GuaranteeNotice = {
    id: generateId(),
    noticeNo: data.noticeNo || generateNo('DB'),
    biddingDocumentId: data.biddingDocumentId || '',
    biddingDocumentName: data.biddingDocumentName || '',
    issueDate: data.issueDate || '',
    unitId: data.unitId || '',
    unitName: data.unitName || '',
    depositAmount: data.depositAmount || 0,
    deadline: data.deadline,
    paymentMethod: data.paymentMethod,
    remark: data.remark,
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: 'admin',
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  mockGuaranteeNotices.unshift(newItem);
  return { success: true, data: newItem };
}

export async function updateGuaranteeNotice(id: string, data: Partial<GuaranteeNotice>): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(500);
  const index = mockGuaranteeNotices.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as GuaranteeNotice, message: '未找到记录' };
  mockGuaranteeNotices[index] = { ...mockGuaranteeNotices[index], ...data };
  return { success: true, data: mockGuaranteeNotices[index] };
}

export async function deleteGuaranteeNotice(id: string): Promise<ApiResponse<null>> {
  await delay(300);
  mockGuaranteeNotices = mockGuaranteeNotices.filter(d => d.id !== id);
  return { success: true, data: null };
}

// 根据ID获取详情
export async function getGuaranteeNoticeById(id: string): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(300);
  const item = mockGuaranteeNotices.find(d => d.id === id);
  if (!item) return { success: false, data: null as unknown as GuaranteeNotice, message: '未找到记录' };
  return { success: true, data: item };
}

// 提交审批
export async function submitGuaranteeNotice(id: string): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(500);
  const index = mockGuaranteeNotices.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as GuaranteeNotice, message: '未找到记录' };
  mockGuaranteeNotices[index].status = 'pending';
  return { success: true, data: mockGuaranteeNotices[index] };
}

// 审批通过
export async function approveGuaranteeNotice(id: string): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(500);
  const index = mockGuaranteeNotices.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as GuaranteeNotice, message: '未找到记录' };
  mockGuaranteeNotices[index].status = 'approved';
  return { success: true, data: mockGuaranteeNotices[index] };
}

// 驳回
export async function rejectGuaranteeNotice(id: string): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(500);
  const index = mockGuaranteeNotices.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as GuaranteeNotice, message: '未找到记录' };
  mockGuaranteeNotices[index].status = 'rejected';
  return { success: true, data: mockGuaranteeNotices[index] };
}

// 撤回
export async function withdrawGuaranteeNotice(id: string): Promise<ApiResponse<GuaranteeNotice>> {
  await delay(500);
  const index = mockGuaranteeNotices.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as GuaranteeNotice, message: '未找到记录' };
  mockGuaranteeNotices[index].status = 'withdrawn';
  return { success: true, data: mockGuaranteeNotices[index] };
}
