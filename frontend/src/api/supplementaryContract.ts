/**
 * 补充协议 API
 */

import type { ApiResponse, SupplementaryContract } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 数据（与合同变更关联）
const mockSupplementaryContracts: SupplementaryContract[] = [
  {
    id: '1',
    contractNo: 'BC202601001',
    contractName: '智慧城市建设项目采购合同补充协议',
    mainContractId: '1',
    mainContractNo: 'HT202601001',
    mainContractName: '智慧城市建设项目采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    changeId: '1',
    changeNo: 'BG202601001',
    beforeAmount: 5000000,
    changeAmount: 800000,
    afterAmount: 5800000,
    changeReason: '因项目范围扩大，需增加采购设备数量，原合同金额不足以覆盖新增需求',
    changeClause: '增加第5条补充条款，约定新增设备型号及数量',
    content: '补充协议正文：\n\n根据双方协商，对原合同进行如下变更：\n1. 增加采购设备数量\n2. 调整合同总金额\n3. 其他条款不变',
    attachments: [],
    signDate: '2026-01-16',
    status: 'signed',
    createdBy: '张三',
    createdAt: '2026-01-15 10:00:00',
    updatedAt: '2026-01-16 15:30:00',
  },
  {
    id: '2',
    contractNo: 'BC202601002',
    contractName: '数据中心运维服务合同补充协议',
    mainContractId: '2',
    mainContractNo: 'HT202601002',
    mainContractName: '数据中心运维服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    changeId: '2',
    changeNo: 'BG202601002',
    beforeAmount: 3000000,
    changeAmount: -300000,
    afterAmount: 2700000,
    changeReason: '服务内容调整，减少部分非核心运维服务',
    changeClause: '修改第3条服务范围，删除非核心系统运维内容',
    content: '',
    attachments: [],
    signDate: '2026-01-22',
    status: 'signed',
    createdBy: '李四',
    createdAt: '2026-01-20 11:00:00',
    updatedAt: '2026-01-22 14:00:00',
  },
  {
    id: '3',
    contractNo: 'BC202602001',
    contractName: '办公设备租赁合同补充协议',
    mainContractId: '3',
    mainContractNo: 'HT202602001',
    mainContractName: '办公设备租赁合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    changeId: '3',
    changeNo: 'BG202602001',
    beforeAmount: 500000,
    changeAmount: 150000,
    afterAmount: 650000,
    changeReason: '租赁设备数量增加',
    changeClause: '',
    content: '',
    attachments: [],
    signDate: '2026-02-07',
    status: 'signed',
    createdBy: '王五',
    createdAt: '2026-02-05 15:00:00',
    updatedAt: '2026-02-07 10:00:00',
  },
  {
    id: '4',
    contractNo: 'BC202602002',
    contractName: '软件开发外包合同补充协议',
    mainContractId: '4',
    mainContractNo: 'HT202602002',
    mainContractName: '软件开发外包合同',
    projectId: '4',
    projectName: '企业管理系统开发',
    changeId: '4',
    changeNo: 'BG202602002',
    beforeAmount: 2000000,
    changeAmount: 500000,
    afterAmount: 2500000,
    changeReason: '需求变更导致开发工作量增加',
    changeClause: '增加功能模块开发内容，延期交付时间',
    content: '补充协议：\n\n因需求变更，双方协商一致：\n1. 增加3个功能模块\n2. 交付时间延长30天\n3. 合同金额相应调整',
    attachments: [],
    signDate: '2026-02-18',
    status: 'signed',
    createdBy: '赵六',
    createdAt: '2026-02-15 12:00:00',
    updatedAt: '2026-02-18 16:00:00',
  },
  {
    id: '5',
    contractNo: 'BC202603001',
    contractName: '云服务器租赁合同补充协议',
    mainContractId: '6',
    mainContractNo: 'HT202603001',
    mainContractName: '云服务器租赁合同',
    projectId: '6',
    projectName: '云基础设施建设项目',
    changeId: '6',
    changeNo: 'BG202603001',
    beforeAmount: 1200000,
    changeAmount: 300000,
    afterAmount: 1500000,
    changeReason: '服务器配置升级',
    changeClause: '升级服务器配置，增加存储空间',
    content: '',
    attachments: [],
    signDate: '2026-03-07',
    status: 'signed',
    createdBy: '张三',
    createdAt: '2026-03-05 11:00:00',
    updatedAt: '2026-03-07 15:00:00',
  },
];

// 生成编号
function generateContractNo(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const seq = String(mockSupplementaryContracts.length + 1).padStart(3, '0');
  return `BC${year}${month}${seq}`;
}

/**
 * 获取所有补充协议列表
 */
export async function fetchSupplementaryContracts(): Promise<ApiResponse<SupplementaryContract[]>> {
  await delay(500);
  return {
    success: true,
    data: mockSupplementaryContracts,
  };
}

/**
 * 根据主合同ID获取补充协议列表
 */
export async function fetchSupplementaryByMainContract(mainContractId: string): Promise<ApiResponse<SupplementaryContract[]>> {
  await delay(300);
  const list = mockSupplementaryContracts.filter(item => item.mainContractId === mainContractId);
  return {
    success: true,
    data: list,
  };
}

/**
 * 根据变更单ID获取补充协议
 */
export async function fetchSupplementaryByChangeId(changeId: string): Promise<ApiResponse<SupplementaryContract | null>> {
  await delay(300);
  const item = mockSupplementaryContracts.find(item => item.changeId === changeId);
  return {
    success: true,
    data: item || null,
  };
}

/**
 * 获取补充协议详情
 */
export async function fetchSupplementaryById(id: string): Promise<ApiResponse<SupplementaryContract>> {
  await delay(300);
  const item = mockSupplementaryContracts.find(item => item.id === id);
  if (!item) {
    return {
      success: false,
      data: null as unknown as SupplementaryContract,
      message: '补充协议不存在',
    };
  }
  return {
    success: true,
    data: item,
  };
}

/**
 * 创建补充协议
 */
export async function createSupplementaryContract(data: Partial<SupplementaryContract>): Promise<ApiResponse<SupplementaryContract>> {
  await delay(500);
  const newItem: SupplementaryContract = {
    id: String(mockSupplementaryContracts.length + 1),
    contractNo: data.contractNo || generateContractNo(),
    contractName: data.contractName || '',
    mainContractId: data.mainContractId || '',
    mainContractNo: data.mainContractNo || '',
    mainContractName: data.mainContractName || '',
    projectId: data.projectId,
    projectName: data.projectName,
    changeId: data.changeId || '',
    changeNo: data.changeNo || '',
    beforeAmount: data.beforeAmount || 0,
    changeAmount: data.changeAmount || 0,
    afterAmount: data.afterAmount || 0,
    changeReason: data.changeReason || '',
    changeClause: data.changeClause,
    content: data.content,
    attachments: data.attachments || [],
    signDate: data.signDate,
    status: data.status || 'pending_sign',
    createdBy: data.createdBy || '系统',
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  };
  mockSupplementaryContracts.push(newItem);
  return {
    success: true,
    data: newItem,
  };
}

/**
 * 完成签章
 */
export async function completeSign(id: string, signDate: string): Promise<ApiResponse<void>> {
  await delay(500);
  const index = mockSupplementaryContracts.findIndex(item => item.id === id);
  if (index === -1) {
    return {
      success: false,
      data: undefined as unknown as void,
      message: '补充协议不存在',
    };
  }
  mockSupplementaryContracts[index].status = 'signed';
  mockSupplementaryContracts[index].signDate = signDate;
  mockSupplementaryContracts[index].updatedAt = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
  return {
    success: true,
    data: undefined as unknown as void,
  };
}
