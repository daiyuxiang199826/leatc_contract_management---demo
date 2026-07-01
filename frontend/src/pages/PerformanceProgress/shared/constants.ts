import type { PerformanceStatus, MilestoneStatus } from '@/types';

// 履约状态颜色映射
export const PERFORMANCE_STATUS_COLOR: Record<PerformanceStatus, string> = {
  pending: 'default',
  in_progress: 'processing',
  completed: 'success',
  delayed: 'error',
};

// 履约状态名称映射
export const PERFORMANCE_STATUS_MAP: Record<PerformanceStatus, string> = {
  pending: '待设置',
  in_progress: '执行中',
  completed: '已完成',
  delayed: '已延期',
};

// 里程碑状态颜色映射
export const MILESTONE_STATUS_COLOR: Record<MilestoneStatus, string> = {
  pending: 'default',
  in_progress: 'processing',
  completed: 'success',
  delayed: 'error',
};

// 里程碑状态名称映射
export const MILESTONE_STATUS_MAP: Record<MilestoneStatus, string> = {
  pending: '未开始',
  in_progress: '进行中',
  completed: '已完成',
  delayed: '已延期',
};