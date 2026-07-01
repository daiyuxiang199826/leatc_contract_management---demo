import type { EvaluationResult, RecommendCooperation, WorkflowStatus } from '@/types';

// 单据状态颜色映射
export const STATUS_MAP: Record<WorkflowStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  pending: { label: '审批中', color: 'processing' },
  approved: { label: '已通过', color: 'success' },
  rejected: { label: '已驳回', color: 'error' },
  withdrawn: { label: '已撤销', color: 'warning' },
  voided: { label: '已作废', color: 'default' },
  completed: { label: '登记完成', color: 'success' },
};

// 评价结果颜色映射
export const EVALUATION_RESULT_COLOR: Record<EvaluationResult, string> = {
  '优秀': 'success',
  '良好': 'processing',
  '一般': 'warning',
  '较差': 'error',
};

// 是否推荐继续合作颜色映射
export const RECOMMEND_COLOR: Record<RecommendCooperation, string> = {
  '是': 'success',
  '否': 'error',
  '待观察': 'warning',
};

// 评价结果选项
export const EVALUATION_RESULT_OPTIONS = [
  { label: '优秀', value: '优秀' },
  { label: '良好', value: '良好' },
  { label: '一般', value: '一般' },
  { label: '较差', value: '较差' },
];

// 是否推荐继续合作选项
export const RECOMMEND_OPTIONS = [
  { label: '是', value: '是' },
  { label: '否', value: '否' },
  { label: '待观察', value: '待观察' },
];

// 评分选项（1-5分）
export const SCORE_OPTIONS = [
  { label: '1分', value: 1 },
  { label: '2分', value: 2 },
  { label: '3分', value: 3 },
  { label: '4分', value: 4 },
  { label: '5分', value: 5 },
];