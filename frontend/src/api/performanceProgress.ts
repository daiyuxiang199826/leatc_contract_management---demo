/**
 * 履约进度跟踪 API
 * 功能：履约进度列表查询、详情查询、里程碑更新
 * 规范：函数签名统一，原型阶段使用 Mock 实现
 */
import type { ApiResponse, PerformanceProgress, Milestone } from '../types';

// 模拟延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 数据：履约进度列表
const mockProgressList: PerformanceProgress[] = [
  {
    id: '1',
    contractId: '10',
    contractNo: 'HT2026060010',
    contractName: '信息化系统建设合同',
    contractType: '服务合同',
    contractAmount: 5000000,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    progress: 65,
    milestoneCompleted: 3,
    milestoneTotal: 5,
    performanceStatus: 'in_progress',
    handler: '张三',
    milestones: [
      { id: 'm1', sequence: 1, name: '项目启动', planDate: '2026-01-15', actualDate: '2026-01-15', weight: 10, status: 'completed', completionRemark: '项目启动会议已召开' },
      { id: 'm2', sequence: 2, name: '需求确认', planDate: '2026-02-15', actualDate: '2026-02-20', weight: 15, status: 'completed', completionRemark: '需求文档已签字确认' },
      { id: 'm3', sequence: 3, name: '系统设计完成', planDate: '2026-04-01', actualDate: '2026-04-05', weight: 20, status: 'completed', completionRemark: '设计文档已评审通过' },
      { id: 'm4', sequence: 4, name: '系统开发完成', planDate: '2026-08-01', weight: 30, status: 'in_progress' },
      { id: 'm5', sequence: 5, name: '项目验收', planDate: '2026-12-01', weight: 25, status: 'pending' },
    ],
    createdAt: '2026-01-01 10:00:00',
    updatedAt: '2026-06-10 15:30:00',
  },
  {
    id: '2',
    contractId: '11',
    contractNo: 'HT2026060011',
    contractName: '办公设备采购合同',
    contractType: '采购合同',
    contractAmount: 800000,
    startDate: '2026-03-01',
    endDate: '2026-06-30',
    progress: 100,
    milestoneCompleted: 4,
    milestoneTotal: 4,
    performanceStatus: 'completed',
    handler: '李四',
    milestones: [
      { id: 'm1', sequence: 1, name: '合同签订', planDate: '2026-03-05', actualDate: '2026-03-05', weight: 10, status: 'completed' },
      { id: 'm2', sequence: 2, name: '设备采购', planDate: '2026-04-01', actualDate: '2026-04-01', weight: 30, status: 'completed' },
      { id: 'm3', sequence: 3, name: '设备安装', planDate: '2026-05-01', actualDate: '2026-05-02', weight: 30, status: 'completed' },
      { id: 'm4', sequence: 4, name: '验收完成', planDate: '2026-06-01', actualDate: '2026-06-01', weight: 30, status: 'completed' },
    ],
    createdAt: '2026-03-01 09:00:00',
    updatedAt: '2026-06-01 16:00:00',
  },
  {
    id: '3',
    contractId: '12',
    contractNo: 'HT2026060012',
    contractName: '厂房建设工程合同',
    contractType: '工程合同',
    contractAmount: 12000000,
    startDate: '2026-02-01',
    endDate: '2026-10-31',
    progress: 40,
    milestoneCompleted: 2,
    milestoneTotal: 6,
    performanceStatus: 'delayed',
    handler: '王五',
    milestones: [
      { id: 'm1', sequence: 1, name: '基础施工', planDate: '2026-03-01', actualDate: '2026-03-05', weight: 15, status: 'completed' },
      { id: 'm2', sequence: 2, name: '主体结构', planDate: '2026-05-01', actualDate: '2026-05-10', weight: 25, status: 'completed' },
      { id: 'm3', sequence: 3, name: '外墙施工', planDate: '2026-06-01', weight: 15, status: 'delayed' },
      { id: 'm4', sequence: 4, name: '内部装修', planDate: '2026-08-01', weight: 20, status: 'pending' },
      { id: 'm5', sequence: 5, name: '设备安装', planDate: '2026-09-01', weight: 15, status: 'pending' },
      { id: 'm6', sequence: 6, name: '竣工验收', planDate: '2026-10-01', weight: 10, status: 'pending' },
    ],
    createdAt: '2026-02-01 08:00:00',
    updatedAt: '2026-06-12 10:00:00',
  },
  {
    id: '4',
    contractId: '13',
    contractNo: 'HT2026060013',
    contractName: '年度咨询服务合同',
    contractType: '服务合同',
    contractAmount: 300000,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    progress: 50,
    milestoneCompleted: 2,
    milestoneTotal: 4,
    performanceStatus: 'in_progress',
    handler: '赵六',
    milestones: [
      { id: 'm1', sequence: 1, name: '第一阶段咨询', planDate: '2026-03-31', actualDate: '2026-03-31', weight: 25, status: 'completed' },
      { id: 'm2', sequence: 2, name: '第二阶段咨询', planDate: '2026-06-30', actualDate: '2026-06-28', weight: 25, status: 'completed' },
      { id: 'm3', sequence: 3, name: '第三阶段咨询', planDate: '2026-09-30', weight: 25, status: 'pending' },
      { id: 'm4', sequence: 4, name: '年度总结报告', planDate: '2026-12-31', weight: 25, status: 'pending' },
    ],
    createdAt: '2026-01-01 09:00:00',
    updatedAt: '2026-06-28 14:00:00',
  },
  // === 合同审批刚通过，待设置里程碑 ===
  {
    id: '5',
    contractId: '14',
    contractNo: 'HT2026060014',
    contractName: '网络安全加固服务合同',
    contractType: '服务合同',
    contractAmount: 450000,
    startDate: '2026-07-01',
    endDate: '2026-12-31',
    progress: 0,
    milestoneCompleted: 0,
    milestoneTotal: 0,
    performanceStatus: 'pending',
    handler: '陈七',
    milestones: [], // 空数组，待经办人设置
    createdAt: '2026-06-15 10:30:00',
    updatedAt: '2026-06-15 10:30:00',
  },
  {
    id: '6',
    contractId: '15',
    contractNo: 'HT2026060015',
    contractName: '物流仓储外包合同',
    contractType: '服务合同',
    contractAmount: 1200000,
    startDate: '2026-07-01',
    endDate: '2027-06-30',
    progress: 0,
    milestoneCompleted: 0,
    milestoneTotal: 0,
    performanceStatus: 'pending',
    handler: '周八',
    milestones: [], // 空数组，待经办人设置
    createdAt: '2026-06-15 11:00:00',
    updatedAt: '2026-06-15 11:00:00',
  },
  {
    id: '7',
    contractId: '16',
    contractNo: 'HT2026060016',
    contractName: '软件开发外包合同',
    contractType: '服务合同',
    contractAmount: 800000,
    startDate: '2026-06-20',
    endDate: '2026-09-30',
    progress: 0,
    milestoneCompleted: 0,
    milestoneTotal: 0,
    performanceStatus: 'pending',
    handler: '吴九',
    milestones: [], // 空数组，待经办人设置
    createdAt: '2026-06-15 14:00:00',
    updatedAt: '2026-06-15 14:00:00',
  },
];

/**
 * 获取履约进度列表
 */
export async function getProgressList(): Promise<ApiResponse<PerformanceProgress[]>> {
  await delay(500);
  return {
    success: true,
    data: mockProgressList,
  };
}

/**
 * 获取履约进度详情
 * @param id 履约进度ID
 */
export async function getProgressDetail(id: string): Promise<ApiResponse<PerformanceProgress>> {
  await delay(500);
  const progress = mockProgressList.find(p => p.id === id);
  if (progress) {
    return {
      success: true,
      data: progress,
    };
  }
  return {
    success: false,
    data: null as unknown as PerformanceProgress,
    message: '未找到履约进度记录',
  };
}

/**
 * 更新里程碑节点
 * @param progressId 履约进度ID
 * @param milestoneId 里程碑ID
 * @param data 里程碑更新数据
 */
export async function updateMilestone(
  progressId: string,
  milestoneId: string,
  data: Partial<Milestone>
): Promise<ApiResponse<Milestone>> {
  await delay(500);
  const progress = mockProgressList.find(p => p.id === progressId);
  if (!progress) {
    return {
      success: false,
      data: null as unknown as Milestone,
      message: '未找到履约进度记录',
    };
  }
  const milestone = progress.milestones.find(m => m.id === milestoneId);
  if (!milestone) {
    return {
      success: false,
      data: null as unknown as Milestone,
      message: '未找到里程碑节点',
    };
  }
  // 更新里程碑数据
  Object.assign(milestone, data);
  // 更新里程碑状态
  if (data.actualDate) {
    milestone.status = 'completed';
  }
  // 重新计算进度
  const completedWeight = progress.milestones
    .filter(m => m.status === 'completed')
    .reduce((sum, m) => sum + m.weight, 0);
  progress.progress = completedWeight;
  progress.milestoneCompleted = progress.milestones.filter(m => m.status === 'completed').length;
  // 更新履约状态
  if (progress.progress === 100) {
    progress.performanceStatus = 'completed';
  } else if (progress.milestones.some(m => m.status === 'delayed')) {
    progress.performanceStatus = 'delayed';
  } else {
    progress.performanceStatus = 'in_progress';
  }
  progress.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return {
    success: true,
    data: milestone,
  };
}

/**
 * 添加里程碑节点
 * @param progressId 履约进度ID
 * @param milestone 里程碑数据
 */
export async function addMilestone(
  progressId: string,
  milestone: Omit<Milestone, 'id' | 'sequence'>
): Promise<ApiResponse<Milestone>> {
  await delay(500);
  const progress = mockProgressList.find(p => p.id === progressId);
  if (!progress) {
    return {
      success: false,
      data: null as unknown as Milestone,
      message: '未找到履约进度记录',
    };
  }
  const newMilestone: Milestone = {
    id: `m${Date.now()}`,
    sequence: progress.milestones.length + 1,
    ...milestone,
    status: milestone.actualDate ? 'completed' : 'pending',
  };
  progress.milestones.push(newMilestone);
  progress.milestoneTotal = progress.milestones.length;
  progress.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return {
    success: true,
    data: newMilestone,
  };
}

/**
 * 删除里程碑节点
 * @param progressId 履约进度ID
 * @param milestoneId 里程碑ID
 */
export async function deleteMilestone(
  progressId: string,
  milestoneId: string
): Promise<ApiResponse<void>> {
  await delay(500);
  const progress = mockProgressList.find(p => p.id === progressId);
  if (!progress) {
    return {
      success: false,
      data: undefined,
      message: '未找到履约进度记录',
    };
  }
  const milestone = progress.milestones.find(m => m.id === milestoneId);
  if (!milestone) {
    return {
      success: false,
      data: undefined,
      message: '未找到里程碑节点',
    };
  }
  // 已完成的里程碑不可删除
  if (milestone.status === 'completed') {
    return {
      success: false,
      data: undefined,
      message: '已完成的里程碑节点不可删除',
    };
  }
  progress.milestones = progress.milestones.filter(m => m.id !== milestoneId);
  // 重新排序
  progress.milestones.forEach((m, index) => {
    m.sequence = index + 1;
  });
  progress.milestoneTotal = progress.milestones.length;
  progress.milestoneCompleted = progress.milestones.filter(m => m.status === 'completed').length;
  progress.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return {
    success: true,
    data: undefined,
  };
}