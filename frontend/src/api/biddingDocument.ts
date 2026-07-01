import type { ApiResponse, BiddingDocument } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).substring(2, 9);
const generateNo = (prefix: string) => `${prefix}${new Date().toISOString().slice(0, 7).replace('-', '')}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;

const biddingMethods: Array<'公开招标' | '邀请招标' | '竞争性谈判' | '询价采购' | '单一来源'> = ['公开招标', '邀请招标', '竞争性谈判', '询价采购', '单一来源'];
const procurementTypes: Array<'货物' | '工程' | '服务'> = ['货物', '工程', '服务'];
const statuses: Array<'draft' | 'pending' | 'approved' | 'rejected'> = ['draft', 'pending', 'approved', 'rejected'];
const biddingStatuses: Array<'in_progress' | 'completed'> = ['in_progress', 'completed'];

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

function generateMockDocuments(): BiddingDocument[] {
  const docs: BiddingDocument[] = [];
  for (let i = 0; i < 20; i++) {
    const hasDeposit = Math.random() > 0.3;
    const depositAmount = hasDeposit ? Math.floor(Math.random() * 500000) + 100000 : undefined;
    docs.push({
      id: String(i + 1),
      documentNo: `ZB20260${String(i + 1).padStart(3, '0')}`,
      documentName: `${projectNames[i]}招标文件`,
      projectId: String(i + 1),
      projectName: projectNames[i],
      biddingMethod: biddingMethods[i % 5],
      procurementType: procurementTypes[i % 3],
      hasDeposit,
      depositAmount,
      depositDeadline: hasDeposit ? `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}` : undefined,
      openDate: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      deadline: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 17:00`,
      budgetAmount: Math.floor(Math.random() * 50000000) + 1000000,
      summary: `本项目为${projectNames[i]}，欢迎符合条件的投标人参与投标。`,
      qualifications: [
        { id: '1', type: '资质要求', description: '具备相应资质等级证书' },
        { id: '2', type: '业绩要求', description: '近三年内完成过类似项目' },
      ],
      contractTerms: [
        { id: '1', name: '付款方式', content: '按进度分期付款' },
      ],
      attachments: [],
      biddingStatus: i < 5 ? 'completed' : biddingStatuses[i % 2],
      status: i < 3 ? 'approved' : statuses[i % 4],
      winnerId: i < 5 ? String((i % 20) + 1) : undefined,
      winnerName: i < 5 ? unitNames[i % 20] : undefined,
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`,
      updatedAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`,
    });
  }
  return docs;
}

let mockDocuments: BiddingDocument[] = generateMockDocuments();

export async function getBiddingDocumentList(): Promise<ApiResponse<BiddingDocument[]>> {
  await delay(500);
  return { success: true, data: [...mockDocuments] };
}

export async function getBiddingDocumentDetail(id: string): Promise<ApiResponse<BiddingDocument | null>> {
  await delay(300);
  const doc = mockDocuments.find(d => d.id === id);
  return { success: true, data: doc || null };
}

export async function createBiddingDocument(data: Partial<BiddingDocument>): Promise<ApiResponse<BiddingDocument>> {
  await delay(500);
  const newDoc: BiddingDocument = {
    id: generateId(),
    documentNo: data.documentNo || generateNo('ZB'),
    documentName: data.documentName || '',
    projectId: data.projectId || '',
    projectName: data.projectName || '',
    biddingMethod: data.biddingMethod || '公开招标',
    procurementType: data.procurementType || '工程',
    hasDeposit: data.hasDeposit ?? false,
    depositAmount: data.depositAmount,
    depositDeadline: data.depositDeadline,
    openDate: data.openDate || '',
    deadline: data.deadline || '',
    budgetAmount: data.budgetAmount,
    summary: data.summary,
    qualifications: data.qualifications || [],
    contractTerms: data.contractTerms || [],
    attachments: data.attachments || [],
    biddingStatus: 'in_progress',
    status: 'draft',
    winnerId: data.winnerId,
    winnerName: data.winnerName,
    createdBy: 'admin',
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  mockDocuments.unshift(newDoc);
  return { success: true, data: newDoc };
}

export async function updateBiddingDocument(id: string, data: Partial<BiddingDocument>): Promise<ApiResponse<BiddingDocument>> {
  await delay(500);
  const index = mockDocuments.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingDocument, message: '未找到记录' };
  mockDocuments[index] = { ...mockDocuments[index], ...data, updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ') };
  return { success: true, data: mockDocuments[index] };
}

export async function deleteBiddingDocument(id: string): Promise<ApiResponse<null>> {
  await delay(300);
  mockDocuments = mockDocuments.filter(d => d.id !== id);
  return { success: true, data: null };
}

// 提交审批
export async function submitBiddingDocument(id: string): Promise<ApiResponse<BiddingDocument>> {
  await delay(500);
  const index = mockDocuments.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingDocument, message: '未找到记录' };
  mockDocuments[index] = { ...mockDocuments[index], status: 'pending', updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ') };
  return { success: true, data: mockDocuments[index] };
}

// 审批通过
export async function approveBiddingDocument(id: string): Promise<ApiResponse<BiddingDocument>> {
  await delay(500);
  const index = mockDocuments.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingDocument, message: '未找到记录' };
  mockDocuments[index] = { ...mockDocuments[index], status: 'approved', updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ') };
  return { success: true, data: mockDocuments[index] };
}

// 驳回
export async function rejectBiddingDocument(id: string): Promise<ApiResponse<BiddingDocument>> {
  await delay(500);
  const index = mockDocuments.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingDocument, message: '未找到记录' };
  mockDocuments[index] = { ...mockDocuments[index], status: 'rejected', updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ') };
  return { success: true, data: mockDocuments[index] };
}

// 撤回
export async function withdrawBiddingDocument(id: string): Promise<ApiResponse<BiddingDocument>> {
  await delay(500);
  const index = mockDocuments.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingDocument, message: '未找到记录' };
  mockDocuments[index] = { ...mockDocuments[index], status: 'draft', updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ') };
  return { success: true, data: mockDocuments[index] };
}
