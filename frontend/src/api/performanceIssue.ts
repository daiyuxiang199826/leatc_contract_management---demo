/**
 * 履约问题记录 API
 * 功能：问题记录的增删改查、问题处理
 * 规范：函数签名统一，原型阶段使用 Mock 实现
 */
import type { ApiResponse, PerformanceIssue } from '../types';

// 模拟延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 生成问题编号：QT + 年月 + 4位序号
const generateIssueNo = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const seq = String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0');
  return `QT${year}${month}${seq}`;
};

// Mock 数据：问题记录列表
const mockIssueList: PerformanceIssue[] = [
  {
    id: '1',
    issueNo: 'QT2026060001',
    contractId: '10',
    contractNo: 'HT2026060010',
    contractName: '信息化系统建设合同',
    issueType: '质量问题',
    issueTitle: '系统功能不符合需求',
    issueDate: '2026-05-15',
    severity: '较重',
    description: '用户管理模块缺少批量导入功能，与需求文档不符。需求文档明确要求支持Excel批量导入用户数据，但当前系统仅支持手动逐条添加。',
    responsibility: '对方',
    estimatedImpact: 50000,
    attachments: [],
    handler: '张三',
    deadline: '2026-06-15',
    solution: '要求供应商在两周内完成功能补充开发，并进行测试验证。',
    processResult: '已解决',
    actualDate: '2026-06-10',
    processRemark: '功能已补充完成，测试通过，符合需求文档要求。',
    status: 'resolved',
    createdBy: '张三',
    createdAt: '2026-05-15 10:00:00',
    updatedAt: '2026-06-10 16:00:00',
  },
  {
    id: '2',
    issueNo: 'QT2026060002',
    contractId: '12',
    contractNo: 'HT2026060012',
    contractName: '厂房建设工程合同',
    issueType: '延期问题',
    issueTitle: '外墙施工进度滞后',
    issueDate: '2026-06-05',
    severity: '严重',
    description: '外墙施工原计划6月1日完成，实际已滞后5天。主要原因是材料供应不及时，供应商承诺的瓷砖6月3日才到货。',
    responsibility: '双方',
    estimatedImpact: 100000,
    attachments: [],
    handler: '王五',
    deadline: '2026-06-20',
    solution: '协调材料供应商加快后续批次供货，增加施工人员，加班赶工。',
    processResult: '部分解决',
    actualDate: '2026-06-18',
    processRemark: '外墙施工已完成80%，预计还需3天完成剩余部分。',
    status: 'processing',
    createdBy: '王五',
    createdAt: '2026-06-05 14:00:00',
    updatedAt: '2026-06-18 09:00:00',
  },
  {
    id: '3',
    issueNo: 'QT2026060003',
    contractId: '11',
    contractNo: 'HT2026060011',
    contractName: '办公设备采购合同',
    issueType: '质量问题',
    issueTitle: '部分设备存在质量缺陷',
    issueDate: '2026-05-20',
    severity: '一般',
    description: '采购的打印机中有2台存在卡纸问题，打印质量不稳定。',
    responsibility: '对方',
    estimatedImpact: 5000,
    attachments: [],
    handler: '李四',
    deadline: '2026-06-05',
    solution: '联系供应商进行设备更换或维修。',
    processResult: '已解决',
    actualDate: '2026-06-01',
    processRemark: '供应商已更换2台新打印机，测试正常。',
    status: 'resolved',
    createdBy: '李四',
    createdAt: '2026-05-20 11:00:00',
    updatedAt: '2026-06-01 15:00:00',
  },
  {
    id: '4',
    issueNo: 'QT2026060004',
    contractId: '10',
    contractNo: 'HT2026060010',
    contractName: '信息化系统建设合同',
    issueType: '违约行为',
    issueTitle: '未按约定时间交付阶段性成果',
    issueDate: '2026-04-10',
    severity: '较重',
    description: '合同约定4月5日交付第一阶段成果，实际延迟5天交付。',
    responsibility: '对方',
    estimatedImpact: 30000,
    attachments: [],
    handler: '张三',
    deadline: '2026-04-20',
    status: 'pending',
    createdBy: '张三',
    createdAt: '2026-04-10 09:00:00',
    updatedAt: '2026-04-10 09:00:00',
  },
  {
    id: '5',
    issueNo: 'QT2026060005',
    contractId: '13',
    contractNo: 'HT2026060013',
    contractName: '年度咨询服务合同',
    issueType: '其他',
    issueTitle: '咨询服务响应不及时',
    issueDate: '2026-06-01',
    severity: '一般',
    description: '咨询顾问对问题的响应时间超过合同约定的24小时。',
    responsibility: '对方',
    estimatedImpact: 0,
    attachments: [],
    handler: '赵六',
    deadline: '2026-06-10',
    solution: '与咨询公司沟通，要求加强服务响应。',
    processResult: '未解决',
    actualDate: '2026-06-08',
    processRemark: '咨询公司承诺改进，但实际响应时间仍不达标。',
    status: 'escalated',
    createdBy: '赵六',
    createdAt: '2026-06-01 10:00:00',
    updatedAt: '2026-06-08 14:00:00',
  },
];

/**
 * 获取问题记录列表
 */
export async function getIssueList(): Promise<ApiResponse<PerformanceIssue[]>> {
  await delay(500);
  return {
    success: true,
    data: mockIssueList,
  };
}

/**
 * 获取问题记录详情
 * @param id 问题记录ID
 */
export async function getIssueDetail(id: string): Promise<ApiResponse<PerformanceIssue>> {
  await delay(500);
  const issue = mockIssueList.find(i => i.id === id);
  if (issue) {
    return {
      success: true,
      data: issue,
    };
  }
  return {
    success: false,
    data: null as unknown as PerformanceIssue,
    message: '未找到问题记录',
  };
}

/**
 * 创建问题记录
 * @param data 问题记录数据
 */
export async function createIssue(data: Omit<PerformanceIssue, 'id' | 'issueNo' | 'status' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<PerformanceIssue>> {
  await delay(500);
  const newIssue: PerformanceIssue = {
    ...data,
    id: `${Date.now()}`,
    issueNo: generateIssueNo(),
    status: 'pending',
    createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  mockIssueList.unshift(newIssue);
  return {
    success: true,
    data: newIssue,
  };
}

/**
 * 更新问题记录
 * @param id 问题记录ID
 * @param data 更新数据
 */
export async function updateIssue(id: string, data: Partial<PerformanceIssue>): Promise<ApiResponse<PerformanceIssue>> {
  await delay(500);
  const issue = mockIssueList.find(i => i.id === id);
  if (!issue) {
    return {
      success: false,
      data: null as unknown as PerformanceIssue,
      message: '未找到问题记录',
    };
  }
  // 已解决或已升级的问题不可编辑
  if (issue.status === 'resolved' || issue.status === 'escalated') {
    return {
      success: false,
      data: null as unknown as PerformanceIssue,
      message: '已解决或已升级的问题不可编辑',
    };
  }
  const updatedIssue: PerformanceIssue = {
    ...issue,
    ...data,
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  // 根据处理结果更新状态
  if (data.processResult === '已解决') {
    updatedIssue.status = 'resolved';
  } else if (data.solution && !issue.solution) {
    updatedIssue.status = 'processing';
  }
  // 更新列表中的数据
  const index = mockIssueList.findIndex(i => i.id === id);
  if (index !== -1) {
    mockIssueList[index] = updatedIssue;
  }
  return {
    success: true,
    data: updatedIssue,
  };
}

/**
 * 删除问题记录
 * @param id 问题记录ID
 */
export async function deleteIssue(id: string): Promise<ApiResponse<void>> {
  await delay(500);
  const issue = mockIssueList.find(i => i.id === id);
  if (!issue) {
    return {
      success: false,
      data: undefined,
      message: '未找到问题记录',
    };
  }
  // 只有待处理状态的问题可删除
  if (issue.status !== 'pending') {
    return {
      success: false,
      data: undefined,
      message: '只有待处理状态的问题可删除',
    };
  }
  const index = mockIssueList.findIndex(i => i.id === id);
  if (index !== -1) {
    mockIssueList.splice(index, 1);
  }
  return {
    success: true,
    data: undefined,
  };
}