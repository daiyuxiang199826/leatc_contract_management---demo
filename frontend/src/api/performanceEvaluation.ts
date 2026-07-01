/**
 * 履约评价 API
 * 功能：评价列表查询、详情查询、创建、更新、删除
 * 规范：函数签名统一，原型阶段使用 Mock 实现
 */
import type { ApiResponse, PerformanceEvaluation, EvaluationResult } from '../types';

// 模拟延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 生成评价编号：PJ + 年月 + 4位序号
const generateEvaluationNo = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const seq = String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0');
  return `PJ${year}${month}${seq}`;
};

// 根据综合评分计算评价结果
const calculateEvaluationResult = (score: number): EvaluationResult => {
  if (score >= 4.5) return '优秀';
  if (score >= 3.5) return '良好';
  if (score >= 2.5) return '一般';
  return '较差';
};

// Mock 数据：评价列表
const mockEvaluationList: PerformanceEvaluation[] = [
  {
    id: '1',
    evaluationNo: 'PJ2026060001',
    contractId: '10',
    contractNo: 'HT2026060010',
    contractName: '信息化系统建设合同',
    evaluatedUnit: '华为技术有限公司',
    evaluationDate: '2026-06-15',
    timelinessScore: 5,
    qualityScore: 4,
    cooperationScore: 5,
    communicationScore: 4,
    overallScore: 4.5,
    evaluationResult: '优秀',
    evaluationRemark: '项目整体交付质量优秀，技术团队专业能力强，响应及时。系统功能完整，性能稳定，用户体验良好。',
    improvementSuggestion: '建议加强文档交付的规范性，提供更详细的技术文档。',
    recommendCooperation: '是',
    evaluator: '张三',
    status: 'approved',
    createdAt: '2026-06-15 10:00:00',
    updatedAt: '2026-06-16 14:00:00',
  },
  {
    id: '2',
    evaluationNo: 'PJ2026060002',
    contractId: '11',
    contractNo: 'HT2026060011',
    contractName: '办公设备采购合同',
    evaluatedUnit: '联想集团',
    evaluationDate: '2026-06-20',
    timelinessScore: 4,
    qualityScore: 4,
    cooperationScore: 4,
    communicationScore: 4,
    overallScore: 4.0,
    evaluationResult: '良好',
    evaluationRemark: '设备质量符合要求，交付及时，售后服务响应较快。',
    improvementSuggestion: '建议优化包装运输流程，减少运输损耗。',
    recommendCooperation: '是',
    evaluator: '李四',
    status: 'approved',
    createdAt: '2026-06-20 09:00:00',
    updatedAt: '2026-06-21 15:00:00',
  },
  {
    id: '3',
    evaluationNo: 'PJ2026060003',
    contractId: '12',
    contractNo: 'HT2026060012',
    contractName: '厂房建设工程合同',
    evaluatedUnit: '中建三局',
    evaluationDate: '2026-06-25',
    timelinessScore: 3,
    qualityScore: 4,
    cooperationScore: 3,
    communicationScore: 3,
    overallScore: 3.25,
    evaluationResult: '一般',
    evaluationRemark: '工程质量达标，但进度略有滞后，沟通协调有待加强。',
    improvementSuggestion: '建议加强项目管理，提高进度管控能力，增强与业主方的沟通。',
    recommendCooperation: '待观察',
    evaluator: '王五',
    status: 'pending',
    createdAt: '2026-06-25 11:00:00',
    updatedAt: '2026-06-25 11:00:00',
  },
  {
    id: '4',
    evaluationNo: 'PJ2026060004',
    contractId: '13',
    contractNo: 'HT2026060013',
    contractName: '年度咨询服务合同',
    evaluatedUnit: '德勤咨询',
    evaluationDate: '2026-06-28',
    timelinessScore: 2,
    qualityScore: 3,
    cooperationScore: 2,
    communicationScore: 2,
    overallScore: 2.25,
    evaluationResult: '较差',
    evaluationRemark: '咨询报告质量一般，响应时间较长，多次未能按时交付成果。',
    improvementSuggestion: '建议更换咨询团队或终止合作。',
    recommendCooperation: '否',
    evaluator: '赵六',
    status: 'draft',
    createdAt: '2026-06-28 10:00:00',
    updatedAt: '2026-06-28 10:00:00',
  },
];

/**
 * 获取评价列表
 */
export async function getEvaluationList(): Promise<ApiResponse<PerformanceEvaluation[]>> {
  await delay(500);
  return {
    success: true,
    data: mockEvaluationList,
  };
}

/**
 * 获取评价详情
 * @param id 评价ID
 */
export async function getEvaluationDetail(id: string): Promise<ApiResponse<PerformanceEvaluation>> {
  await delay(500);
  const evaluation = mockEvaluationList.find(e => e.id === id);
  if (evaluation) {
    return {
      success: true,
      data: evaluation,
    };
  }
  return {
    success: false,
    data: null as unknown as PerformanceEvaluation,
    message: '未找到评价记录',
  };
}

/**
 * 创建评价
 * @param data 评价数据
 */
export async function createEvaluation(data: Omit<PerformanceEvaluation, 'id' | 'evaluationNo' | 'overallScore' | 'evaluationResult' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<PerformanceEvaluation>> {
  await delay(500);
  // 计算综合评分
  const overallScore = (data.timelinessScore + data.qualityScore + data.cooperationScore + data.communicationScore) / 4;
  // 计算评价结果
  const evaluationResult = calculateEvaluationResult(overallScore);
  
  const newEvaluation: PerformanceEvaluation = {
    ...data,
    id: `${Date.now()}`,
    evaluationNo: generateEvaluationNo(),
    overallScore,
    evaluationResult,
    createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  mockEvaluationList.unshift(newEvaluation);
  return {
    success: true,
    data: newEvaluation,
  };
}

/**
 * 更新评价
 * @param id 评价ID
 * @param data 更新数据
 */
export async function updateEvaluation(id: string, data: Partial<PerformanceEvaluation>): Promise<ApiResponse<PerformanceEvaluation>> {
  await delay(500);
  const evaluation = mockEvaluationList.find(e => e.id === id);
  if (!evaluation) {
    return {
      success: false,
      data: null as unknown as PerformanceEvaluation,
      message: '未找到评价记录',
    };
  }
  // 已完成的评价不可编辑
  if (evaluation.status === 'approved') {
    return {
      success: false,
      data: null as unknown as PerformanceEvaluation,
      message: '已完成的评价不可编辑',
    };
  }
  
  // 如果更新了评分，重新计算综合评分和评价结果
  let overallScore = evaluation.overallScore;
  let evaluationResult = evaluation.evaluationResult;
  if (data.timelinessScore || data.qualityScore || data.cooperationScore || data.communicationScore) {
    const t = data.timelinessScore ?? evaluation.timelinessScore;
    const q = data.qualityScore ?? evaluation.qualityScore;
    const c = data.cooperationScore ?? evaluation.cooperationScore;
    const cm = data.communicationScore ?? evaluation.communicationScore;
    overallScore = (t + q + c + cm) / 4;
    evaluationResult = calculateEvaluationResult(overallScore);
  }
  
  const updatedEvaluation: PerformanceEvaluation = {
    ...evaluation,
    ...data,
    overallScore,
    evaluationResult,
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  
  const index = mockEvaluationList.findIndex(e => e.id === id);
  if (index !== -1) {
    mockEvaluationList[index] = updatedEvaluation;
  }
  return {
    success: true,
    data: updatedEvaluation,
  };
}

/**
 * 删除评价
 * @param id 评价ID
 */
export async function deleteEvaluation(id: string): Promise<ApiResponse<void>> {
  await delay(500);
  const evaluation = mockEvaluationList.find(e => e.id === id);
  if (!evaluation) {
    return {
      success: false,
      data: undefined,
      message: '未找到评价记录',
    };
  }
  // 只有草稿状态的评价可删除
  if (evaluation.status !== 'draft') {
    return {
      success: false,
      data: undefined,
      message: '只有草稿状态的评价可删除',
    };
  }
  const index = mockEvaluationList.findIndex(e => e.id === id);
  if (index !== -1) {
    mockEvaluationList.splice(index, 1);
  }
  return {
    success: true,
    data: undefined,
  };
}

/**
 * 提交评价审批
 * @param id 评价ID
 */
export async function submitEvaluation(id: string): Promise<ApiResponse<PerformanceEvaluation>> {
  await delay(500);
  const evaluation = mockEvaluationList.find(e => e.id === id);
  if (!evaluation) {
    return {
      success: false,
      data: null as unknown as PerformanceEvaluation,
      message: '未找到评价记录',
    };
  }
  if (evaluation.status !== 'draft') {
    return {
      success: false,
      data: null as unknown as PerformanceEvaluation,
      message: '只有草稿状态的评价可提交',
    };
  }
  const updatedEvaluation: PerformanceEvaluation = {
    ...evaluation,
    status: 'pending',
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  const index = mockEvaluationList.findIndex(e => e.id === id);
  if (index !== -1) {
    mockEvaluationList[index] = updatedEvaluation;
  }
  return {
    success: true,
    data: updatedEvaluation,
  };
}

/**
 * 审批通过评价
 * @param id 评价ID
 */
export async function approveEvaluation(id: string): Promise<ApiResponse<PerformanceEvaluation>> {
  await delay(500);
  const evaluation = mockEvaluationList.find(e => e.id === id);
  if (!evaluation) {
    return {
      success: false,
      data: null as unknown as PerformanceEvaluation,
      message: '未找到评价记录',
    };
  }
  if (evaluation.status !== 'pending') {
    return {
      success: false,
      data: null as unknown as PerformanceEvaluation,
      message: '只有审批中的评价可审批',
    };
  }
  const updatedEvaluation: PerformanceEvaluation = {
    ...evaluation,
    status: 'approved',
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  const index = mockEvaluationList.findIndex(e => e.id === id);
  if (index !== -1) {
    mockEvaluationList[index] = updatedEvaluation;
  }
  return {
    success: true,
    data: updatedEvaluation,
  };
}