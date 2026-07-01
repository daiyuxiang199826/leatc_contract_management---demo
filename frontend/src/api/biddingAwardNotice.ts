import type { ApiResponse, AwardNotice } from '../types';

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

function generateMockAwardNotices(): AwardNotice[] {
  const items: AwardNotice[] = [];
  for (let i = 0; i < 20; i++) {
    items.push({
      id: String(i + 1),
      noticeNo: `ZT20260${String(i + 1).padStart(3, '0')}`,
      biddingDocumentId: String((i % 20) + 1),
      biddingDocumentName: `${projectNames[i % 20]}招标文件`,
      issueDate: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      winnerId: String((i % 20) + 1),
      winnerName: unitNames[i % 20],
      awardAmount: Math.floor(Math.random() * 50000000) + 1000000,
      signDeadline: `2026-0${((i + 1) % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      remark: '请中标单位在规定时间内签订合同。',
      attachments: [],
      status: i < 5 ? 'approved' : statuses[i % 4],
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`,
    });
  }
  return items;
}

let mockAwardNotices: AwardNotice[] = generateMockAwardNotices();

export async function getBiddingAwardNoticeList(): Promise<ApiResponse<AwardNotice[]>> {
  await delay(500);
  return { success: true, data: [...mockAwardNotices] };
}

export async function createBiddingAwardNotice(data: Partial<AwardNotice>): Promise<ApiResponse<AwardNotice>> {
  await delay(500);
  const newItem: AwardNotice = {
    id: generateId(),
    noticeNo: data.noticeNo || generateNo('ZB'),
    biddingDocumentId: data.biddingDocumentId || '',
    biddingDocumentName: data.biddingDocumentName || '',
    issueDate: data.issueDate || '',
    winnerId: data.winnerId || '',
    winnerName: data.winnerName || '',
    awardAmount: data.awardAmount || 0,
    signDeadline: data.signDeadline,
    remark: data.remark,
    attachments: data.attachments || [],
    status: 'draft',
    createdBy: 'admin',
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  mockAwardNotices.unshift(newItem);
  return { success: true, data: newItem };
}

export async function updateBiddingAwardNotice(id: string, data: Partial<AwardNotice>): Promise<ApiResponse<AwardNotice>> {
  await delay(500);
  const index = mockAwardNotices.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as AwardNotice, message: '未找到记录' };
  mockAwardNotices[index] = { ...mockAwardNotices[index], ...data };
  return { success: true, data: mockAwardNotices[index] };
}

export async function deleteBiddingAwardNotice(id: string): Promise<ApiResponse<null>> {
  await delay(300);
  mockAwardNotices = mockAwardNotices.filter(d => d.id !== id);
  return { success: true, data: null };
}

// 根据ID获取中标通知详情
export async function getBiddingAwardNoticeById(id: string): Promise<ApiResponse<AwardNotice>> {
  await delay(300);
  const item = mockAwardNotices.find(d => d.id === id);
  if (!item) return { success: false, data: null as unknown as AwardNotice, message: '未找到记录' };
  return { success: true, data: item };
}
