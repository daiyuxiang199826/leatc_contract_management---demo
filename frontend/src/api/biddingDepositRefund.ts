import type { ApiResponse, DepositRefund } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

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

const refundStatuses: Array<'pending' | 'refunding' | 'refunded'> = ['pending', 'refunding', 'refunded'];

function generateMockDepositRefunds(): DepositRefund[] {
  const items: DepositRefund[] = [];
  for (let i = 0; i < 20; i++) {
    const submittedAmount = Math.floor(Math.random() * 500000) + 100000;
    const refundStatus = refundStatuses[i % 3];
    const refundedAmount = refundStatus === 'pending' ? 0 : refundStatus === 'refunding' ? Math.floor(submittedAmount * 0.5) : submittedAmount;
    const refunds = [];
    if (refundedAmount > 0) {
      refunds.push({
        id: `${i + 1}-1`,
        amount: refundedAmount,
        date: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
        method: '银行转账' as const,
        account: '6222****1234',
        remark: '退还投标保证金',
        attachments: [],
      });
    }
    items.push({
      id: String(i + 1),
      refundNo: `TK20260${String(i + 1).padStart(3, '0')}`,
      biddingDocumentId: String((i % 20) + 1),
      biddingDocumentName: `${projectNames[i % 20]}招标文件`,
      unitId: String((i % 20) + 1),
      unitName: unitNames[i % 20],
      submittedAmount,
      refundedAmount,
      refundableAmount: submittedAmount - refundedAmount,
      refundStatus,
      refunds,
      createdBy: 'admin',
      createdAt: `2026-0${(i % 12) + 1}-${String((i % 28) + 1).padStart(2, '0')} 12:00:00`,
    });
  }
  return items;
}

const mockDepositRefunds: DepositRefund[] = generateMockDepositRefunds();

export async function getBiddingDepositRefundList(): Promise<ApiResponse<DepositRefund[]>> {
  await delay(500);
  return { success: true, data: [...mockDepositRefunds] };
}

export async function updateBiddingDepositRefund(id: string, data: Partial<DepositRefund>): Promise<ApiResponse<DepositRefund>> {
  await delay(500);
  const index = mockDepositRefunds.findIndex(d => d.id === id);
  if (index === -1) return { success: false, data: null as unknown as DepositRefund, message: '未找到记录' };
  mockDepositRefunds[index] = { ...mockDepositRefunds[index], ...data };
  return { success: true, data: mockDepositRefunds[index] };
}
