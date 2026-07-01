import type {
  ApiResponse,
  PerformanceDepositCollection,
  PerformanceDepositCollectionStatus,
} from '@/types';

// Mock 数据 - 履约保证金收取记录（20条）
const mockCollections: PerformanceDepositCollection[] = [
  {
    id: '1',
    collectionNo: 'PDC-2024-001',
    contractId: 'c1',
    contractNo: 'HT-2024-001',
    contractName: '智慧园区建设项目合同',
    partyB: '北京智慧科技有限公司',
    contractDepositAmount: 500000,
    actualCollectionAmount: 500000,
    collectionDate: '2024-01-15',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880123456789',
    collectionRemark: '首期保证金全额收取',
    attachments: [],
    status: 'collected',
    createdBy: '张财务',
    createdAt: '2024-01-15 10:30:00',
    updatedAt: '2024-01-15 10:30:00',
  },
  {
    id: '2',
    collectionNo: 'PDC-2024-002',
    contractId: 'c2',
    contractNo: 'HT-2024-002',
    contractName: '数据中心运维服务合同',
    partyB: '上海数据服务有限公司',
    contractDepositAmount: 200000,
    actualCollectionAmount: 100000,
    collectionDate: '2024-01-20',
    collectionMethod: 'guarantee',
    collectionAccount: '',
    collectionRemark: '保函形式收取，保函编号：BH-2024-001',
    attachments: ['保函扫描件.pdf'],
    status: 'partial',
    createdBy: '李财务',
    createdAt: '2024-01-20 14:20:00',
    updatedAt: '2024-01-20 14:20:00',
  },
  {
    id: '3',
    collectionNo: 'PDC-2024-003',
    contractId: 'c3',
    contractNo: 'HT-2024-003',
    contractName: '企业云平台开发合同',
    partyB: '深圳云计算科技有限公司',
    contractDepositAmount: 300000,
    actualCollectionAmount: 300000,
    collectionDate: '2024-02-01',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880234567890',
    collectionRemark: '保证金全额收取',
    attachments: [],
    status: 'collected',
    createdBy: '张财务',
    createdAt: '2024-02-01 09:15:00',
    updatedAt: '2024-02-01 09:15:00',
  },
  {
    id: '4',
    collectionNo: 'PDC-2024-004',
    contractId: 'c4',
    contractNo: 'HT-2024-004',
    contractName: '网络安全加固服务合同',
    partyB: '杭州网络安全技术有限公司',
    contractDepositAmount: 150000,
    actualCollectionAmount: 0,
    collectionDate: '',
    collectionMethod: 'bank_transfer',
    collectionAccount: '',
    collectionRemark: '',
    attachments: [],
    status: 'pending',
    createdBy: '王经办',
    createdAt: '2024-02-05 11:00:00',
    updatedAt: '2024-02-05 11:00:00',
  },
  {
    id: '5',
    collectionNo: 'PDC-2024-005',
    contractId: 'c5',
    contractNo: 'HT-2024-005',
    contractName: '办公自动化系统升级合同',
    partyB: '广州办公软件有限公司',
    contractDepositAmount: 80000,
    actualCollectionAmount: 80000,
    collectionDate: '2024-02-10',
    collectionMethod: 'cash',
    collectionAccount: '',
    collectionRemark: '现金收取',
    attachments: ['收款凭证.jpg'],
    status: 'collected',
    createdBy: '李财务',
    createdAt: '2024-02-10 16:30:00',
    updatedAt: '2024-02-10 16:30:00',
  },
  {
    id: '6',
    collectionNo: 'PDC-2024-006',
    contractId: 'c6',
    contractNo: 'HT-2024-006',
    contractName: '视频监控系统建设合同',
    partyB: '成都安防科技有限公司',
    contractDepositAmount: 250000,
    actualCollectionAmount: 150000,
    collectionDate: '2024-02-15',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880345678901',
    collectionRemark: '部分收取，剩余部分保函形式',
    attachments: [],
    status: 'partial',
    createdBy: '张财务',
    createdAt: '2024-02-15 10:00:00',
    updatedAt: '2024-02-15 10:00:00',
  },
  {
    id: '7',
    collectionNo: 'PDC-2024-007',
    contractId: 'c7',
    contractNo: 'HT-2024-007',
    contractName: 'ERP系统定制开发合同',
    partyB: '武汉企业管理软件有限公司',
    contractDepositAmount: 400000,
    actualCollectionAmount: 400000,
    collectionDate: '2024-02-20',
    collectionMethod: 'guarantee',
    collectionAccount: '',
    collectionRemark: '保函全额收取，保函编号：BH-2024-002',
    attachments: ['保函原件.pdf'],
    status: 'collected',
    createdBy: '王财务',
    createdAt: '2024-02-20 13:45:00',
    updatedAt: '2024-02-20 13:45:00',
  },
  {
    id: '8',
    collectionNo: 'PDC-2024-008',
    contractId: 'c8',
    contractNo: 'HT-2024-008',
    contractName: '智能仓储管理系统合同',
    partyB: '南京物流科技有限公司',
    contractDepositAmount: 180000,
    actualCollectionAmount: 0,
    collectionDate: '',
    collectionMethod: 'bank_transfer',
    collectionAccount: '',
    collectionRemark: '',
    attachments: [],
    status: 'pending',
    createdBy: '李经办',
    createdAt: '2024-02-25 09:30:00',
    updatedAt: '2024-02-25 09:30:00',
  },
  {
    id: '9',
    collectionNo: 'PDC-2024-009',
    contractId: 'c9',
    contractNo: 'HT-2024-009',
    contractName: '移动应用开发合同',
    partyB: '杭州移动互联网有限公司',
    contractDepositAmount: 120000,
    actualCollectionAmount: 120000,
    collectionDate: '2024-03-01',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880456789012',
    collectionRemark: '保证金全额收取',
    attachments: [],
    status: 'collected',
    createdBy: '张财务',
    createdAt: '2024-03-01 11:20:00',
    updatedAt: '2024-03-01 11:20:00',
  },
  {
    id: '10',
    collectionNo: 'PDC-2024-010',
    contractId: 'c10',
    contractNo: 'HT-2024-010',
    contractName: '大数据分析平台建设合同',
    partyB: '北京大数据技术有限公司',
    contractDepositAmount: 600000,
    actualCollectionAmount: 300000,
    collectionDate: '2024-03-05',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880567890123',
    collectionRemark: '首期收取30万，后续分期收取',
    attachments: [],
    status: 'partial',
    createdBy: '李财务',
    createdAt: '2024-03-05 15:00:00',
    updatedAt: '2024-03-05 15:00:00',
  },
  {
    id: '11',
    collectionNo: 'PDC-2024-011',
    contractId: 'c11',
    contractNo: 'HT-2024-011',
    contractName: '物联网平台开发合同',
    partyB: '深圳物联网科技有限公司',
    contractDepositAmount: 350000,
    actualCollectionAmount: 350000,
    collectionDate: '2024-03-10',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880678901234',
    collectionRemark: '保证金全额收取',
    attachments: ['转账凭证.pdf'],
    status: 'collected',
    createdBy: '王财务',
    createdAt: '2024-03-10 10:30:00',
    updatedAt: '2024-03-10 10:30:00',
  },
  {
    id: '12',
    collectionNo: 'PDC-2024-012',
    contractId: 'c12',
    contractNo: 'HT-2024-012',
    contractName: '人工智能算法服务合同',
    partyB: '上海人工智能研究院',
    contractDepositAmount: 450000,
    actualCollectionAmount: 0,
    collectionDate: '',
    collectionMethod: 'guarantee',
    collectionAccount: '',
    collectionRemark: '',
    attachments: [],
    status: 'pending',
    createdBy: '张经办',
    createdAt: '2024-03-15 14:00:00',
    updatedAt: '2024-03-15 14:00:00',
  },
  {
    id: '13',
    collectionNo: 'PDC-2024-013',
    contractId: 'c13',
    contractNo: 'HT-2024-013',
    contractName: '区块链应用开发合同',
    partyB: '广州区块链技术有限公司',
    contractDepositAmount: 280000,
    actualCollectionAmount: 280000,
    collectionDate: '2024-03-20',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880789012345',
    collectionRemark: '保证金全额收取',
    attachments: [],
    status: 'collected',
    createdBy: '李财务',
    createdAt: '2024-03-20 09:45:00',
    updatedAt: '2024-03-20 09:45:00',
  },
  {
    id: '14',
    collectionNo: 'PDC-2024-014',
    contractId: 'c14',
    contractNo: 'HT-2024-014',
    contractName: '智慧交通系统建设合同',
    partyB: '成都智慧城市科技有限公司',
    contractDepositAmount: 550000,
    actualCollectionAmount: 200000,
    collectionDate: '2024-03-25',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880890123456',
    collectionRemark: '首期收取20万',
    attachments: [],
    status: 'partial',
    createdBy: '张财务',
    createdAt: '2024-03-25 13:30:00',
    updatedAt: '2024-03-25 13:30:00',
  },
  {
    id: '15',
    collectionNo: 'PDC-2024-015',
    contractId: 'c15',
    contractNo: 'HT-2024-015',
    contractName: '电子商务平台升级合同',
    partyB: '杭州电商科技有限公司',
    contractDepositAmount: 160000,
    actualCollectionAmount: 160000,
    collectionDate: '2024-04-01',
    collectionMethod: 'guarantee',
    collectionAccount: '',
    collectionRemark: '保函形式收取，保函编号：BH-2024-003',
    attachments: ['保函文件.pdf'],
    status: 'collected',
    createdBy: '王财务',
    createdAt: '2024-04-01 11:00:00',
    updatedAt: '2024-04-01 11:00:00',
  },
  {
    id: '16',
    collectionNo: 'PDC-2024-016',
    contractId: 'c16',
    contractNo: 'HT-2024-016',
    contractName: '在线教育平台开发合同',
    partyB: '北京在线教育科技有限公司',
    contractDepositAmount: 220000,
    actualCollectionAmount: 0,
    collectionDate: '',
    collectionMethod: 'bank_transfer',
    collectionAccount: '',
    collectionRemark: '',
    attachments: [],
    status: 'pending',
    createdBy: '李经办',
    createdAt: '2024-04-05 10:15:00',
    updatedAt: '2024-04-05 10:15:00',
  },
  {
    id: '17',
    collectionNo: 'PDC-2024-017',
    contractId: 'c17',
    contractNo: 'HT-2024-017',
    contractName: '医疗信息系统建设合同',
    partyB: '武汉医疗科技有限公司',
    contractDepositAmount: 380000,
    actualCollectionAmount: 380000,
    collectionDate: '2024-04-10',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225880901234567',
    collectionRemark: '保证金全额收取',
    attachments: [],
    status: 'collected',
    createdBy: '张财务',
    createdAt: '2024-04-10 14:30:00',
    updatedAt: '2024-04-10 14:30:00',
  },
  {
    id: '18',
    collectionNo: 'PDC-2024-018',
    contractId: 'c18',
    contractNo: 'HT-2024-018',
    contractName: '金融风控系统开发合同',
    partyB: '上海金融科技有限公司',
    contractDepositAmount: 500000,
    actualCollectionAmount: 250000,
    collectionDate: '2024-04-15',
    collectionMethod: 'bank_transfer',
    collectionAccount: '6225881012345678',
    collectionRemark: '部分收取，剩余保函',
    attachments: [],
    status: 'partial',
    createdBy: '李财务',
    createdAt: '2024-04-15 09:00:00',
    updatedAt: '2024-04-15 09:00:00',
  },
  {
    id: '19',
    collectionNo: 'PDC-2024-019',
    contractId: 'c19',
    contractNo: 'HT-2024-019',
    contractName: '智能制造系统建设合同',
    partyB: '深圳智能制造科技有限公司',
    contractDepositAmount: 420000,
    actualCollectionAmount: 420000,
    collectionDate: '2024-04-20',
    collectionMethod: 'cash',
    collectionAccount: '',
    collectionRemark: '现金全额收取',
    attachments: ['收款凭证.jpg'],
    status: 'collected',
    createdBy: '王财务',
    createdAt: '2024-04-20 16:00:00',
    updatedAt: '2024-04-20 16:00:00',
  },
  {
    id: '20',
    collectionNo: 'PDC-2024-020',
    contractId: 'c20',
    contractNo: 'HT-2024-020',
    contractName: '新能源管理平台合同',
    partyB: '广州新能源科技有限公司',
    contractDepositAmount: 300000,
    actualCollectionAmount: 0,
    collectionDate: '',
    collectionMethod: 'bank_transfer',
    collectionAccount: '',
    collectionRemark: '',
    attachments: [],
    status: 'pending',
    createdBy: '张经办',
    createdAt: '2024-04-25 11:30:00',
    updatedAt: '2024-04-25 11:30:00',
  },
];

// 获取履约保证金收取列表
export async function getPerformanceDepositCollectionList(params?: {
  keyword?: string;
  partyB?: string;
  collectionDateStart?: string;
  collectionDateEnd?: string;
  status?: PerformanceDepositCollectionStatus;
}): Promise<ApiResponse<PerformanceDepositCollection[]>> {
  // 模拟筛选逻辑
  let filteredData = [...mockCollections];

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

  if (params?.collectionDateStart) {
    filteredData = filteredData.filter(
      (item) => item.collectionDate >= params.collectionDateStart!
    );
  }

  if (params?.collectionDateEnd) {
    filteredData = filteredData.filter(
      (item) => item.collectionDate <= params.collectionDateEnd!
    );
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

// 获取履约保证金收取详情
export async function getPerformanceDepositCollectionDetail(
  id: string
): Promise<ApiResponse<PerformanceDepositCollection>> {
  const item = mockCollections.find((c) => c.id === id);

  await new Promise((resolve) => setTimeout(resolve, 200));

  if (!item) {
    return {
      success: false,
      data: null as unknown as PerformanceDepositCollection,
      message: '未找到该收取记录',
    };
  }

  return {
    success: true,
    data: item,
  };
}

// 新建履约保证金收取登记
export async function createPerformanceDepositCollection(
  data: Omit<PerformanceDepositCollection, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ApiResponse<void>> {
  const newItem: PerformanceDepositCollection = {
    ...data,
    id: `${mockCollections.length + 1}`,
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };

  mockCollections.push(newItem);

  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    success: true,
    data: undefined as unknown as void,
    message: '收取登记成功',
  };
}

// 编辑履约保证金收取登记
export async function updatePerformanceDepositCollection(
  id: string,
  data: Partial<PerformanceDepositCollection>
): Promise<ApiResponse<void>> {
  const index = mockCollections.findIndex((c) => c.id === id);

  await new Promise((resolve) => setTimeout(resolve, 300));

  if (index === -1) {
    return {
      success: false,
      data: undefined as unknown as void,
      message: '未找到该收取记录',
    };
  }

  mockCollections[index] = {
    ...mockCollections[index],
    ...data,
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };

  return {
    success: true,
    data: undefined as unknown as void,
    message: '编辑成功',
  };
}

// 删除履约保证金收取登记
export async function deletePerformanceDepositCollection(
  id: string
): Promise<ApiResponse<void>> {
  const index = mockCollections.findIndex((c) => c.id === id);

  await new Promise((resolve) => setTimeout(resolve, 300));

  if (index === -1) {
    return {
      success: false,
      data: undefined as unknown as void,
      message: '未找到该收取记录',
    };
  }

  mockCollections.splice(index, 1);

  return {
    success: true,
    data: undefined as unknown as void,
    message: '删除成功',
  };
}