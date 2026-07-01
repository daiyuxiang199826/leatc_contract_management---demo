import type {
  ApiResponse,
  PerformanceDepositRefund,
  PerformanceDepositRefundStatus,
} from '@/types';

// Mock 数据 - 履约保证金退还记录（20条）
const mockRefunds: PerformanceDepositRefund[] = [
  {
    id: '1',
    refundNo: 'PDR-2024-001',
    contractId: 'c1',
    contractNo: 'HT-2024-001',
    contractName: '智慧园区建设项目合同',
    projectId: 'p1',
    projectName: '智慧园区建设项目',
    partyB: '北京智慧科技有限公司',
    contractDepositAmount: 500000,
    collectedAmount: 500000,
    refundedAmount: 500000,
    availableRefundAmount: 0,
    currentRefundAmount: 500000,
    refundDate: '2024-06-15',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880123456789，开户行：中国银行北京分行',
    refundRemark: '项目验收合格，全额退还保证金',
    attachments: ['退款凭证.pdf'],
    status: 'full',
    createdBy: '张财务',
    createdAt: '2024-06-15 10:30:00',
    updatedAt: '2024-06-15 10:30:00',
  },
  {
    id: '2',
    refundNo: 'PDR-2024-002',
    contractId: 'c2',
    contractNo: 'HT-2024-002',
    contractName: '数据中心运维服务合同',
    projectId: 'p2',
    projectName: '数据中心运维项目',
    partyB: '上海数据服务有限公司',
    contractDepositAmount: 200000,
    collectedAmount: 100000,
    refundedAmount: 0,
    availableRefundAmount: 100000,
    currentRefundAmount: 0,
    refundDate: '',
    refundMethod: 'bank_transfer',
    refundAccount: '',
    refundRemark: '',
    attachments: [],
    status: 'none',
    createdBy: '李经办',
    createdAt: '2024-01-20 14:20:00',
    updatedAt: '2024-01-20 14:20:00',
  },
  {
    id: '3',
    refundNo: 'PDR-2024-003',
    contractId: 'c3',
    contractNo: 'HT-2024-003',
    contractName: '企业云平台开发合同',
    projectId: 'p3',
    projectName: '企业云平台项目',
    partyB: '深圳云计算科技有限公司',
    contractDepositAmount: 300000,
    collectedAmount: 300000,
    refundedAmount: 150000,
    availableRefundAmount: 150000,
    currentRefundAmount: 150000,
    refundDate: '2024-07-01',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880234567890，开户行：招商银行深圳分行',
    refundRemark: '项目第一阶段验收合格，退还50%保证金',
    attachments: ['退款凭证.pdf', '验收报告.pdf'],
    status: 'partial',
    createdBy: '张财务',
    createdAt: '2024-07-01 09:15:00',
    updatedAt: '2024-07-01 09:15:00',
  },
  {
    id: '4',
    refundNo: 'PDR-2024-004',
    contractId: 'c5',
    contractNo: 'HT-2024-005',
    contractName: '办公自动化系统升级合同',
    projectId: 'p5',
    projectName: 'OA系统升级项目',
    partyB: '广州办公软件有限公司',
    contractDepositAmount: 80000,
    collectedAmount: 80000,
    refundedAmount: 80000,
    availableRefundAmount: 0,
    currentRefundAmount: 80000,
    refundDate: '2024-08-10',
    refundMethod: 'cash',
    refundAccount: '现金退还',
    refundRemark: '系统升级完成，全额退还保证金',
    attachments: ['退款凭证.jpg'],
    status: 'full',
    createdBy: '李财务',
    createdAt: '2024-08-10 16:30:00',
    updatedAt: '2024-08-10 16:30:00',
  },
  {
    id: '5',
    refundNo: 'PDR-2024-005',
    contractId: 'c6',
    contractNo: 'HT-2024-006',
    contractName: '视频监控系统建设合同',
    projectId: 'p6',
    projectName: '视频监控项目',
    partyB: '成都安防科技有限公司',
    contractDepositAmount: 250000,
    collectedAmount: 150000,
    refundedAmount: 0,
    availableRefundAmount: 150000,
    currentRefundAmount: 0,
    refundDate: '',
    refundMethod: 'bank_transfer',
    refundAccount: '',
    refundRemark: '',
    attachments: [],
    status: 'none',
    createdBy: '张经办',
    createdAt: '2024-02-15 10:00:00',
    updatedAt: '2024-02-15 10:00:00',
  },
  {
    id: '6',
    refundNo: 'PDR-2024-006',
    contractId: 'c7',
    contractNo: 'HT-2024-007',
    contractName: 'ERP系统定制开发合同',
    projectId: 'p7',
    projectName: 'ERP定制项目',
    partyB: '武汉企业管理软件有限公司',
    contractDepositAmount: 400000,
    collectedAmount: 400000,
    refundedAmount: 200000,
    availableRefundAmount: 200000,
    currentRefundAmount: 200000,
    refundDate: '2024-09-01',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880345678901，开户行：工商银行武汉分行',
    refundRemark: 'ERP系统上线运行稳定，退还50%保证金',
    attachments: ['退款凭证.pdf'],
    status: 'partial',
    createdBy: '王财务',
    createdAt: '2024-09-01 13:45:00',
    updatedAt: '2024-09-01 13:45:00',
  },
  {
    id: '7',
    refundNo: 'PDR-2024-007',
    contractId: 'c9',
    contractNo: 'HT-2024-009',
    contractName: '移动应用开发合同',
    projectId: 'p9',
    projectName: '移动应用开发项目',
    partyB: '杭州移动互联网有限公司',
    contractDepositAmount: 120000,
    collectedAmount: 120000,
    refundedAmount: 120000,
    availableRefundAmount: 0,
    currentRefundAmount: 120000,
    refundDate: '2024-09-15',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880456789012，开户行：建设银行杭州分行',
    refundRemark: '移动应用上线，全额退还保证金',
    attachments: ['退款凭证.pdf', '验收报告.pdf'],
    status: 'full',
    createdBy: '张财务',
    createdAt: '2024-09-15 11:20:00',
    updatedAt: '2024-09-15 11:20:00',
  },
  {
    id: '8',
    refundNo: 'PDR-2024-008',
    contractId: 'c10',
    contractNo: 'HT-2024-010',
    contractName: '大数据分析平台建设合同',
    projectId: 'p10',
    projectName: '大数据平台项目',
    partyB: '北京大数据技术有限公司',
    contractDepositAmount: 600000,
    collectedAmount: 300000,
    refundedAmount: 0,
    availableRefundAmount: 300000,
    currentRefundAmount: 0,
    refundDate: '',
    refundMethod: 'bank_transfer',
    refundAccount: '',
    refundRemark: '',
    attachments: [],
    status: 'none',
    createdBy: '李经办',
    createdAt: '2024-03-05 15:00:00',
    updatedAt: '2024-03-05 15:00:00',
  },
  {
    id: '9',
    refundNo: 'PDR-2024-009',
    contractId: 'c11',
    contractNo: 'HT-2024-011',
    contractName: '物联网平台开发合同',
    projectId: 'p11',
    projectName: '物联网平台项目',
    partyB: '深圳物联网科技有限公司',
    contractDepositAmount: 350000,
    collectedAmount: 350000,
    refundedAmount: 175000,
    availableRefundAmount: 175000,
    currentRefundAmount: 175000,
    refundDate: '2024-10-01',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880678901234，开户行：浦发银行深圳分行',
    refundRemark: '物联网平台一期验收合格，退还50%保证金',
    attachments: ['退款凭证.pdf'],
    status: 'partial',
    createdBy: '王财务',
    createdAt: '2024-10-01 10:30:00',
    updatedAt: '2024-10-01 10:30:00',
  },
  {
    id: '10',
    refundNo: 'PDR-2024-010',
    contractId: 'c13',
    contractNo: 'HT-2024-013',
    contractName: '区块链应用开发合同',
    projectId: 'p13',
    projectName: '区块链应用项目',
    partyB: '广州区块链技术有限公司',
    contractDepositAmount: 280000,
    collectedAmount: 280000,
    refundedAmount: 280000,
    availableRefundAmount: 0,
    currentRefundAmount: 280000,
    refundDate: '2024-10-15',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880789012345，开户行：民生银行广州分行',
    refundRemark: '区块链应用上线运行，全额退还保证金',
    attachments: ['退款凭证.pdf'],
    status: 'full',
    createdBy: '李财务',
    createdAt: '2024-10-15 09:45:00',
    updatedAt: '2024-10-15 09:45:00',
  },
  {
    id: '11',
    refundNo: 'PDR-2024-011',
    contractId: 'c14',
    contractNo: 'HT-2024-014',
    contractName: '智慧交通系统建设合同',
    projectId: 'p14',
    projectName: '智慧交通项目',
    partyB: '成都智慧城市科技有限公司',
    contractDepositAmount: 550000,
    collectedAmount: 200000,
    refundedAmount: 0,
    availableRefundAmount: 200000,
    currentRefundAmount: 0,
    refundDate: '',
    refundMethod: 'bank_transfer',
    refundAccount: '',
    refundRemark: '',
    attachments: [],
    status: 'none',
    createdBy: '张经办',
    createdAt: '2024-03-25 13:30:00',
    updatedAt: '2024-03-25 13:30:00',
  },
  {
    id: '12',
    refundNo: 'PDR-2024-012',
    contractId: 'c15',
    contractNo: 'HT-2024-015',
    contractName: '电子商务平台升级合同',
    projectId: 'p15',
    projectName: '电商平台升级项目',
    partyB: '杭州电商科技有限公司',
    contractDepositAmount: 160000,
    collectedAmount: 160000,
    refundedAmount: 80000,
    availableRefundAmount: 80000,
    currentRefundAmount: 80000,
    refundDate: '2024-11-01',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880890123456，开户行：兴业银行杭州分行',
    refundRemark: '电商平台升级一期完成，退还50%保证金',
    attachments: ['退款凭证.pdf', '验收报告.pdf'],
    status: 'partial',
    createdBy: '王财务',
    createdAt: '2024-11-01 11:00:00',
    updatedAt: '2024-11-01 11:00:00',
  },
  {
    id: '13',
    refundNo: 'PDR-2024-013',
    contractId: 'c17',
    contractNo: 'HT-2024-017',
    contractName: '医疗信息系统建设合同',
    projectId: 'p17',
    projectName: '医疗信息系统项目',
    partyB: '武汉医疗科技有限公司',
    contractDepositAmount: 380000,
    collectedAmount: 380000,
    refundedAmount: 380000,
    availableRefundAmount: 0,
    currentRefundAmount: 380000,
    refundDate: '2024-11-15',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880901234567，开户行：中信银行武汉分行',
    refundRemark: '医疗信息系统验收合格，全额退还保证金',
    attachments: ['退款凭证.pdf'],
    status: 'full',
    createdBy: '张财务',
    createdAt: '2024-11-15 14:30:00',
    updatedAt: '2024-11-15 14:30:00',
  },
  {
    id: '14',
    refundNo: 'PDR-2024-014',
    contractId: 'c18',
    contractNo: 'HT-2024-018',
    contractName: '金融风控系统开发合同',
    projectId: 'p18',
    projectName: '金融风控系统项目',
    partyB: '上海金融科技有限公司',
    contractDepositAmount: 500000,
    collectedAmount: 250000,
    refundedAmount: 0,
    availableRefundAmount: 250000,
    currentRefundAmount: 0,
    refundDate: '',
    refundMethod: 'bank_transfer',
    refundAccount: '',
    refundRemark: '',
    attachments: [],
    status: 'none',
    createdBy: '李经办',
    createdAt: '2024-04-15 09:00:00',
    updatedAt: '2024-04-15 09:00:00',
  },
  {
    id: '15',
    refundNo: 'PDR-2024-015',
    contractId: 'c19',
    contractNo: 'HT-2024-019',
    contractName: '智能制造系统建设合同',
    projectId: 'p19',
    projectName: '智能制造系统项目',
    partyB: '深圳智能制造科技有限公司',
    contractDepositAmount: 420000,
    collectedAmount: 420000,
    refundedAmount: 210000,
    availableRefundAmount: 210000,
    currentRefundAmount: 210000,
    refundDate: '2024-12-01',
    refundMethod: 'cash',
    refundAccount: '现金退还',
    refundRemark: '智能制造系统一期验收合格，退还50%保证金',
    attachments: ['退款凭证.jpg'],
    status: 'partial',
    createdBy: '王财务',
    createdAt: '2024-12-01 16:00:00',
    updatedAt: '2024-12-01 16:00:00',
  },
  {
    id: '16',
    refundNo: 'PDR-2024-016',
    contractId: 'c1',
    contractNo: 'HT-2024-001',
    contractName: '智慧园区建设项目合同（补充退还）',
    projectId: 'p1',
    projectName: '智慧园区建设项目',
    partyB: '北京智慧科技有限公司',
    contractDepositAmount: 500000,
    collectedAmount: 500000,
    refundedAmount: 500000,
    availableRefundAmount: 0,
    currentRefundAmount: 0,
    refundDate: '2024-06-15',
    refundMethod: 'bank_transfer',
    refundAccount: '',
    refundRemark: '此为第一条退还记录的补充说明',
    attachments: [],
    status: 'full',
    createdBy: '张财务',
    createdAt: '2024-06-15 10:35:00',
    updatedAt: '2024-06-15 10:35:00',
  },
  {
    id: '17',
    refundNo: 'PDR-2024-017',
    contractId: 'c3',
    contractNo: 'HT-2024-003',
    contractName: '企业云平台开发合同（二期退还）',
    projectId: 'p3',
    projectName: '企业云平台项目',
    partyB: '深圳云计算科技有限公司',
    contractDepositAmount: 300000,
    collectedAmount: 300000,
    refundedAmount: 300000,
    availableRefundAmount: 0,
    currentRefundAmount: 150000,
    refundDate: '2024-12-15',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880234567890，开户行：招商银行深圳分行',
    refundRemark: '项目第二阶段验收合格，退还剩余50%保证金',
    attachments: ['退款凭证.pdf', '验收报告二期.pdf'],
    status: 'full',
    createdBy: '张财务',
    createdAt: '2024-12-15 09:20:00',
    updatedAt: '2024-12-15 09:20:00',
  },
  {
    id: '18',
    refundNo: 'PDR-2024-018',
    contractId: 'c7',
    contractNo: 'HT-2024-007',
    contractName: 'ERP系统定制开发合同（二期退还）',
    projectId: 'p7',
    projectName: 'ERP定制项目',
    partyB: '武汉企业管理软件有限公司',
    contractDepositAmount: 400000,
    collectedAmount: 400000,
    refundedAmount: 400000,
    availableRefundAmount: 0,
    currentRefundAmount: 200000,
    refundDate: '2024-12-20',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880345678901，开户行：工商银行武汉分行',
    refundRemark: 'ERP系统二期上线运行稳定，退还剩余50%保证金',
    attachments: ['退款凭证.pdf'],
    status: 'full',
    createdBy: '王财务',
    createdAt: '2024-12-20 13:50:00',
    updatedAt: '2024-12-20 13:50:00',
  },
  {
    id: '19',
    refundNo: 'PDR-2024-019',
    contractId: 'c11',
    contractNo: 'HT-2024-011',
    contractName: '物联网平台开发合同（二期退还）',
    projectId: 'p11',
    projectName: '物联网平台项目',
    partyB: '深圳物联网科技有限公司',
    contractDepositAmount: 350000,
    collectedAmount: 350000,
    refundedAmount: 350000,
    availableRefundAmount: 0,
    currentRefundAmount: 175000,
    refundDate: '2024-12-25',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880678901234，开户行：浦发银行深圳分行',
    refundRemark: '物联网平台二期验收合格，退还剩余50%保证金',
    attachments: ['退款凭证.pdf'],
    status: 'full',
    createdBy: '王财务',
    createdAt: '2024-12-25 10:35:00',
    updatedAt: '2024-12-25 10:35:00',
  },
  {
    id: '20',
    refundNo: 'PDR-2024-020',
    contractId: 'c15',
    contractNo: 'HT-2024-015',
    contractName: '电子商务平台升级合同（二期退还）',
    projectId: 'p15',
    projectName: '电商平台升级项目',
    partyB: '杭州电商科技有限公司',
    contractDepositAmount: 160000,
    collectedAmount: 160000,
    refundedAmount: 160000,
    availableRefundAmount: 0,
    currentRefundAmount: 80000,
    refundDate: '2024-12-30',
    refundMethod: 'bank_transfer',
    refundAccount: '收款方账号：6225880890123456，开户行：兴业银行杭州分行',
    refundRemark: '电商平台升级二期完成，退还剩余50%保证金',
    attachments: ['退款凭证.pdf', '验收报告二期.pdf'],
    status: 'full',
    createdBy: '王财务',
    createdAt: '2024-12-30 11:05:00',
    updatedAt: '2024-12-30 11:05:00',
  },
];

// 获取履约保证金退还列表
export async function getPerformanceDepositRefundList(params?: {
  keyword?: string;
  partyB?: string;
  refundDateStart?: string;
  refundDateEnd?: string;
  status?: PerformanceDepositRefundStatus;
}): Promise<ApiResponse<PerformanceDepositRefund[]>> {
  // 模拟筛选逻辑
  let filteredData = [...mockRefunds];

  if (params?.keyword) {
    const keyword = params.keyword.toLowerCase();
    filteredData = filteredData.filter(
      (item) =>
        item.contractNo.toLowerCase().includes(keyword) ||
        item.contractName.toLowerCase().includes(keyword)
    );
  }

  if (params?.partyB) {
    filteredData = filteredData.filter((item) => item.partyB.includes(params.partyB!));
  }

  if (params?.refundDateStart) {
    filteredData = filteredData.filter((item) => item.refundDate >= params.refundDateStart!);
  }

  if (params?.refundDateEnd) {
    filteredData = filteredData.filter((item) => item.refundDate <= params.refundDateEnd!);
  }

  if (params?.status) {
    filteredData = filteredData.filter((item) => item.status === params.status);
  }

  // 模拟异步请求
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    success: true,
    data: filteredData,
  };
}

// 获取履约保证金退还详情
export async function getPerformanceDepositRefundDetail(
  id: string
): Promise<ApiResponse<PerformanceDepositRefund>> {
  const item = mockRefunds.find((r) => r.id === id);

  await new Promise((resolve) => setTimeout(resolve, 200));

  if (!item) {
    return {
      success: false,
      data: null as unknown as PerformanceDepositRefund,
      message: '未找到该退还记录',
    };
  }

  return {
    success: true,
    data: item,
  };
}

// 新建履约保证金退还登记
export async function createPerformanceDepositRefund(
  data: Omit<PerformanceDepositRefund, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ApiResponse<void>> {
  const newItem: PerformanceDepositRefund = {
    ...data,
    id: `${mockRefunds.length + 1}`,
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };

  mockRefunds.push(newItem);

  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    success: true,
    data: undefined as unknown as void,
    message: '退还登记成功',
  };
}

// 编辑履约保证金退还登记
export async function updatePerformanceDepositRefund(
  id: string,
  data: Partial<PerformanceDepositRefund>
): Promise<ApiResponse<void>> {
  const index = mockRefunds.findIndex((r) => r.id === id);

  await new Promise((resolve) => setTimeout(resolve, 300));

  if (index === -1) {
    return {
      success: false,
      data: undefined as unknown as void,
      message: '未找到该退还记录',
    };
  }

  mockRefunds[index] = {
    ...mockRefunds[index],
    ...data,
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };

  return {
    success: true,
    data: undefined as unknown as void,
    message: '编辑成功',
  };
}

// 删除履约保证金退还登记
export async function deletePerformanceDepositRefund(
  id: string
): Promise<ApiResponse<void>> {
  const index = mockRefunds.findIndex((r) => r.id === id);

  await new Promise((resolve) => setTimeout(resolve, 300));

  if (index === -1) {
    return {
      success: false,
      data: undefined as unknown as void,
      message: '未找到该退还记录',
    };
  }

  mockRefunds.splice(index, 1);

  return {
    success: true,
    data: undefined as unknown as void,
    message: '删除成功',
  };
}