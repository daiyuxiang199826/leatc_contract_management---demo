import type { ProcessNode, ProcessRecord, FlowComment, WorkflowStatus } from '@/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 已完成流程数据
const completedNodes: ProcessNode[] = [
  {
    id: '1',
    name: '发起',
    nodeType: 'start',
    roleName: '发起人',
    status: 'completed',
    assignees: ['张三'],
    completedAt: '2026-06-13 14:20:32',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '2',
    name: '部门审批',
    nodeType: 'task',
    roleName: '部门经理',
    status: 'completed',
    assignees: ['李四'],
    completedAt: '2026-06-14 17:19:06',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '3',
    name: '财务审批',
    nodeType: 'task',
    roleName: '财务经理',
    status: 'completed',
    assignees: ['王五'],
    completedAt: '2026-06-15 10:30:00',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '4',
    name: '结束',
    nodeType: 'end',
    roleName: '系统',
    status: 'completed',
    assignees: ['系统'],
    completedAt: '2026-06-15 10:31:00',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
];

const completedRecords: ProcessRecord[] = [
  { id: '1', nodeIndex: 1, nodeName: '发起', operator: '张三', status: 'submitted', receiveTime: '2026-06-13 14:20:00', operateTime: '2026-06-13 14:20:32', duration: '32秒' },
  { id: '2', nodeIndex: 2, nodeName: '部门审批', operator: '李四', status: 'viewed', receiveTime: '2026-06-13 14:21:00', operateTime: '2026-06-14 17:19:06', duration: '1天2小时58分钟' },
  { id: '3', nodeIndex: 3, nodeName: '财务审批', operator: '王五', status: 'viewed', receiveTime: '2026-06-14 17:20:00', operateTime: '2026-06-15 10:30:00', duration: '17小时10分钟' },
  { id: '4', nodeIndex: 4, nodeName: '结束', operator: '系统', status: 'submitted', receiveTime: '2026-06-15 10:30:01', operateTime: '2026-06-15 10:31:00', duration: '59秒' },
];

const completedComments: FlowComment[] = [
  {
    id: '1',
    nodeName: '发起',
    author: '张三',
    department: '项目部',
    content: '提交付款申请，请审批。',
    timestamp: '2026-06-13 14:20:32',
    receivers: ['李四'],
    isMine: false,
  },
  {
    id: '2',
    nodeName: '部门审批',
    author: '李四',
    department: '项目部',
    content: '同意，项目进度符合付款条件。',
    timestamp: '2026-06-14 17:19:06',
    receivers: ['王五'],
    isMine: false,
  },
  {
    id: '3',
    nodeName: '财务审批',
    author: '王五',
    department: '财务部',
    content: '审核通过，金额无误。',
    timestamp: '2026-06-15 10:30:00',
    receivers: ['张三'],
    isMine: false,
  },
];

// 审批中流程数据
const pendingNodes: ProcessNode[] = [
  {
    id: '1',
    name: '发起',
    nodeType: 'start',
    roleName: '发起人',
    status: 'completed',
    assignees: ['张三'],
    completedAt: '2026-06-13 14:20:32',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '2',
    name: '部门审批',
    nodeType: 'task',
    roleName: '部门经理',
    status: 'current',
    assignees: ['李四', '王五'],
    statusCount: { unviewed: 2, viewed: 1, operated: 3 },
  },
  {
    id: '3',
    name: '财务审批',
    nodeType: 'task',
    roleName: '财务经理',
    status: 'pending',
  },
  {
    id: '4',
    name: '结束',
    nodeType: 'end',
    roleName: '通知发起人',
    status: 'pending',
  },
];

const pendingRecords: ProcessRecord[] = [
  { id: '1', nodeIndex: 1, nodeName: '发起', operator: '张三', status: 'submitted', receiveTime: '2026-06-13 14:20:00', operateTime: '2026-06-13 14:20:32', duration: '32秒' },
  { id: '2', nodeIndex: 2, nodeName: '部门审批', operator: '李四', status: 'viewed', receiveTime: '2026-06-13 14:21:00', operateTime: '-', duration: '-' },
  { id: '3', nodeIndex: 2, nodeName: '部门审批', operator: '王五', status: 'unviewed', receiveTime: '2026-06-13 14:21:00', operateTime: '-', duration: '-' },
];

const pendingComments: FlowComment[] = [
  {
    id: '1',
    nodeName: '发起',
    author: '张三',
    department: '项目部',
    content: '提交付款申请，请审批。',
    timestamp: '2026-06-13 14:20:32',
    receivers: ['李四', '王五'],
    isMine: true,
    actionLink: '查看表单',
    actionNode: '部门审批',
  },
];

// 草稿流程数据
const draftNodes: ProcessNode[] = [
  {
    id: '1',
    name: '发起',
    nodeType: 'start',
    roleName: '发起人',
    status: 'current',
    assignees: ['当前用户'],
    statusCount: { unviewed: 0, viewed: 0, operated: 0 },
  },
  {
    id: '2',
    name: '部门审批',
    nodeType: 'task',
    roleName: '部门经理',
    status: 'pending',
  },
  {
    id: '3',
    name: '财务审批',
    nodeType: 'task',
    roleName: '财务经理',
    status: 'pending',
  },
  {
    id: '4',
    name: '结束',
    nodeType: 'end',
    roleName: '通知发起人',
    status: 'pending',
  },
];

const draftRecords: ProcessRecord[] = [];

const draftComments: FlowComment[] = [];

// 已驳回流程数据
const rejectedNodes: ProcessNode[] = [
  {
    id: '1',
    name: '发起',
    nodeType: 'start',
    roleName: '发起人',
    status: 'completed',
    assignees: ['张三'],
    completedAt: '2026-06-13 14:20:32',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '2',
    name: '部门审批',
    nodeType: 'task',
    roleName: '部门经理',
    status: 'completed',
    assignees: ['李四'],
    completedAt: '2026-06-14 17:19:06',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '3',
    name: '财务审批',
    nodeType: 'task',
    roleName: '财务经理',
    status: 'terminated',
    assignees: ['王五'],
    completedAt: '2026-06-15 10:30:00',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '4',
    name: '结束',
    nodeType: 'end',
    roleName: '通知发起人',
    status: 'pending',
  },
];

const rejectedRecords: ProcessRecord[] = [
  { id: '1', nodeIndex: 1, nodeName: '发起', operator: '张三', status: 'submitted', receiveTime: '2026-06-13 14:20:00', operateTime: '2026-06-13 14:20:32', duration: '32秒' },
  { id: '2', nodeIndex: 2, nodeName: '部门审批', operator: '李四', status: 'viewed', receiveTime: '2026-06-13 14:21:00', operateTime: '2026-06-14 17:19:06', duration: '1天2小时58分钟' },
  { id: '3', nodeIndex: 3, nodeName: '财务审批', operator: '王五', status: 'submitted', receiveTime: '2026-06-14 17:20:00', operateTime: '2026-06-15 10:30:00', duration: '17小时10分钟' },
];

const rejectedComments: FlowComment[] = [
  {
    id: '1',
    nodeName: '发起',
    author: '张三',
    department: '项目部',
    content: '提交付款申请，请审批。',
    timestamp: '2026-06-13 14:20:32',
    receivers: ['李四'],
    isMine: false,
  },
  {
    id: '2',
    nodeName: '部门审批',
    author: '李四',
    department: '项目部',
    content: '同意，项目进度符合付款条件。',
    timestamp: '2026-06-14 17:19:06',
    receivers: ['王五'],
    isMine: false,
  },
  {
    id: '3',
    nodeName: '财务审批',
    author: '王五',
    department: '财务部',
    content: '驳回：金额计算有误，请核实后重新提交。',
    timestamp: '2026-06-15 10:30:00',
    receivers: ['张三'],
    isMine: false,
  },
];

// 已撤销流程数据
const withdrawnNodes: ProcessNode[] = [
  {
    id: '1',
    name: '发起',
    nodeType: 'start',
    roleName: '发起人',
    status: 'terminated',
    assignees: ['张三'],
    completedAt: '2026-06-13 14:20:32',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '2',
    name: '部门审批',
    nodeType: 'task',
    roleName: '部门经理',
    status: 'pending',
  },
  {
    id: '3',
    name: '财务审批',
    nodeType: 'task',
    roleName: '财务经理',
    status: 'pending',
  },
  {
    id: '4',
    name: '结束',
    nodeType: 'end',
    roleName: '通知发起人',
    status: 'pending',
  },
];

const withdrawnRecords: ProcessRecord[] = [
  { id: '1', nodeIndex: 1, nodeName: '发起', operator: '张三', status: 'submitted', receiveTime: '2026-06-13 14:20:00', operateTime: '2026-06-13 14:20:32', duration: '32秒' },
];

const withdrawnComments: FlowComment[] = [
  {
    id: '1',
    nodeName: '发起',
    author: '张三',
    department: '项目部',
    content: '撤销申请：信息有误，需要修改。',
    timestamp: '2026-06-13 15:00:00',
    receivers: [],
    isMine: true,
  },
];

// 已作废流程数据
const voidedNodes: ProcessNode[] = [
  {
    id: '1',
    name: '发起',
    nodeType: 'start',
    roleName: '发起人',
    status: 'terminated',
    assignees: ['张三'],
    completedAt: '2026-06-13 14:20:32',
    statusCount: { unviewed: 0, viewed: 0, operated: 1 },
  },
  {
    id: '2',
    name: '部门审批',
    nodeType: 'task',
    roleName: '部门经理',
    status: 'pending',
  },
  {
    id: '3',
    name: '财务审批',
    nodeType: 'task',
    roleName: '财务经理',
    status: 'pending',
  },
  {
    id: '4',
    name: '结束',
    nodeType: 'end',
    roleName: '通知发起人',
    status: 'pending',
  },
];

const voidedRecords: ProcessRecord[] = [];

const voidedComments: FlowComment[] = [];

// 根据状态返回流程数据
export async function fetchProcessData(status: WorkflowStatus): Promise<{
  nodes: ProcessNode[];
  records: ProcessRecord[];
  comments: FlowComment[];
}> {
  await delay(300);

  switch (status) {
    case 'approved':
      return { nodes: completedNodes, records: completedRecords, comments: completedComments };
    case 'pending':
      return { nodes: pendingNodes, records: pendingRecords, comments: pendingComments };
    case 'draft':
      return { nodes: draftNodes, records: draftRecords, comments: draftComments };
    case 'rejected':
      return { nodes: rejectedNodes, records: rejectedRecords, comments: rejectedComments };
    case 'withdrawn':
      return { nodes: withdrawnNodes, records: withdrawnRecords, comments: withdrawnComments };
    case 'voided':
      return { nodes: voidedNodes, records: voidedRecords, comments: voidedComments };
    case 'completed':
      return { nodes: completedNodes, records: completedRecords, comments: completedComments };
    default:
      return { nodes: draftNodes, records: draftRecords, comments: draftComments };
  }
}

// 流程操作 Mock
export async function submitProcess(_id: string): Promise<{ success: boolean; message: string }> {
  await delay(500);
  return { success: true, message: '提交成功' };
}

export async function approveProcess(_id: string, _opinion: string): Promise<{ success: boolean; message: string }> {
  await delay(500);
  return { success: true, message: '审批通过' };
}

export async function rejectProcess(_id: string, _opinion: string): Promise<{ success: boolean; message: string }> {
  await delay(500);
  return { success: true, message: '审批驳回' };
}

export async function withdrawProcess(_id: string): Promise<{ success: boolean; message: string }> {
  await delay(500);
  return { success: true, message: '撤销成功' };
}