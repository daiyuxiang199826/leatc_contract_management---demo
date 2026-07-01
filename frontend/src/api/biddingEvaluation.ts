import type { ApiResponse, BiddingEvaluation } from '../types';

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

function generateMockEvaluations(): BiddingEvaluation[] {
  const items: BiddingEvaluation[] = [];
  for (let i = 0; i < 20; i++) {
    const resultCount = Math.floor(Math.random() * 3) + 3;
    const results = [];
    for (let j = 0; j < resultCount; j++) {
      const isRejected = j === resultCount - 1 && Math.random() > 0.7;
      results.push({
        id: `${i + 1}-${j + 1}`,
        rank: j + 1,
        unitId: String((i + j) % 20 + 1),
        unitName: unitNames[(i + j) % 20],
        bidAmount: Math.floor(Math.random() * 50000000) + 1000000,
        score: isRejected ? undefined : Math.floor(Math.random() * 30) + 70,
        isRejected,
        rejectReason: isRejected ? '投标文件不符合要求' : undefined,
      });
    }
    items.push({
      id: String(i + 1),
      evaluationNo: `PB20260${String(i + 1).padStart(3, '0')}`,
      biddingDocumentId: String((i % 20) + 1),
      biddingDocumentName: `${projectNames[i % 20]}招标文件`,
      evaluationDate: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
      committee: '张三、李四、王五、赵六、钱七',
      results,
      status: i < 5 ? 'approved' : statuses[i % 4],
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 18:00:00`,
    });
  }
  return items;
}

let mockEvaluations: BiddingEvaluation[] = generateMockEvaluations();

export async function getBiddingEvaluationList(): Promise<ApiResponse<BiddingEvaluation[]>> {
  await delay(500);
  return { success: true, data: [...mockEvaluations] };
}

export async function createBiddingEvaluation(data: Partial<BiddingEvaluation>): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const newItem: BiddingEvaluation = {
    id: generateId(),
    evaluationNo: data.evaluationNo || generateNo('PB'),
    biddingDocumentId: data.biddingDocumentId || '',
    biddingDocumentName: data.biddingDocumentName || '',
    evaluationDate: data.evaluationDate || '',
    committee: data.committee,
    results: data.results || [],
    status: 'draft',
    createdBy: 'admin',
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  mockEvaluations.unshift(newItem);
  return { success: true, data: newItem };
}

export async function updateBiddingEvaluation(id: string, data: Partial<BiddingEvaluation>): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const index = mockEvaluations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingEvaluation, message: '未找到记录' };
  mockEvaluations[index] = { ...mockEvaluations[index], ...data };
  return { success: true, data: mockEvaluations[index] };
}

export async function deleteBiddingEvaluation(id: string): Promise<ApiResponse<null>> {
  await delay(300);
  mockEvaluations = mockEvaluations.filter(d => d.id !== id);
  return { success: true, data: null };
}

// 获取评标结果详情
export async function getBiddingEvaluationDetail(id: string): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const evaluation = mockEvaluations.find(d => d.id === id);
  if (!evaluation) {
    return { success: false, data: null as unknown as BiddingEvaluation, message: '未找到记录' };
  }
  return { success: true, data: evaluation };
}

// 提交审批
export async function submitBiddingEvaluation(id: string): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const index = mockEvaluations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingEvaluation, message: '未找到记录' };
  mockEvaluations[index] = { ...mockEvaluations[index], status: 'pending' };
  return { success: true, data: mockEvaluations[index] };
}

// 审批通过
export async function approveBiddingEvaluation(id: string): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const index = mockEvaluations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingEvaluation, message: '未找到记录' };
  mockEvaluations[index] = { ...mockEvaluations[index], status: 'approved' };
  return { success: true, data: mockEvaluations[index] };
}

// 驳回
export async function rejectBiddingEvaluation(id: string): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const index = mockEvaluations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingEvaluation, message: '未找到记录' };
  mockEvaluations[index] = { ...mockEvaluations[index], status: 'rejected' };
  return { success: true, data: mockEvaluations[index] };
}

// 撤回
export async function withdrawBiddingEvaluation(id: string): Promise<ApiResponse<BiddingEvaluation>> {
  await delay(500);
  const index = mockEvaluations.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as BiddingEvaluation, message: '未找到记录' };
  mockEvaluations[index] = { ...mockEvaluations[index], status: 'draft' };
  return { success: true, data: mockEvaluations[index] };
}
