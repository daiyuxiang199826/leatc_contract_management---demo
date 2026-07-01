import type { ApiResponse, TodoItem, NotificationItem, ScheduleItem, InvestmentProgress, InvestmentStats } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockTodos: TodoItem[] = [
  { id: '1', title: '智慧城市平台项目立项审批', priority: 'urgent', sender: '张伟', deadline: '2天', type: '项目立项', status: 'pending' },
  { id: '2', title: '5G基站扩容资金拨付审批', priority: 'urgent', sender: '周杰', deadline: '1天', type: '资金拨付', status: 'pending' },
  { id: '3', title: '数据中台年度投资计划审核', priority: 'normal', sender: '李娜', deadline: '5天', type: '计划审核', status: 'pending' },
  { id: '4', title: '新能源充电站合作合同签订', priority: 'normal', sender: '王强', deadline: '3天', type: '合同签订', status: 'pending' },
  { id: '5', title: '产业园区二期立项审批', priority: 'low', sender: '刘伟', deadline: '7天', type: '项目立项', status: 'pending' },
];

const mockNotifications: NotificationItem[] = [
  { id: '1', title: '计划申报提醒', content: '2026年度投资计划申报已开启，请各部门尽快提交', type: 'system', isRead: false, createdAt: '10分钟前' },
  { id: '2', title: '投资预警', content: '本月预算执行率仅35%，低于预期进度', type: 'warning', isRead: false, createdAt: '1小时前' },
  { id: '3', title: '资质到期提醒', content: '合作单位"西门子中国"资质即将到期，请及时续签', type: 'expire', isRead: false, createdAt: '今天' },
  { id: '4', title: '项目审批通过', content: '储备项目"光伏发电项目"已通过立项审批', type: 'approval', isRead: true, createdAt: '昨天' },
  { id: '5', title: '系统维护通知', content: '系统将于今晚22:00-次日6:00进行维护升级', type: 'system', isRead: true, createdAt: '昨天' },
];

const mockSchedules: ScheduleItem[] = [
  { id: '1', title: '智慧城市项目评审会', startTime: '09:00', endTime: '10:30', location: '3楼会议室' },
  { id: '2', title: '年度投资决策会', startTime: '14:00', endTime: '16:00', location: '5楼报告厅' },
  { id: '3', title: '华为合作洽谈', startTime: '16:30', endTime: '17:30', location: '线上会议' },
];

const mockInvestmentProgress: InvestmentProgress[] = [
  { label: '项目立项', value: 12, total: 15, color: '#1677ff' },
  { label: '计划申报', value: 8, total: 15, color: '#52c41a' },
  { label: '资金拨付', value: 5, total: 12, color: '#fa8c16' },
  { label: '合同签订', value: 7, total: 14, color: '#722ed1' },
];

const mockInvestmentStats: InvestmentStats = {
  reserveProjectCount: 15,
  totalInvestment: 24.8,
  cooperationUnitCount: 10,
  pendingApprovalCount: 4,
};

export async function getTodoList(): Promise<ApiResponse<TodoItem[]>> {
  await delay(400);
  return { success: true, data: mockTodos };
}

export async function getNotificationList(): Promise<ApiResponse<NotificationItem[]>> {
  await delay(400);
  return { success: true, data: mockNotifications };
}

export async function getScheduleList(): Promise<ApiResponse<ScheduleItem[]>> {
  await delay(300);
  return { success: true, data: mockSchedules };
}

export async function getInvestmentProgress(): Promise<ApiResponse<InvestmentProgress[]>> {
  await delay(300);
  return { success: true, data: mockInvestmentProgress };
}

export async function getInvestmentStats(): Promise<ApiResponse<InvestmentStats>> {
  await delay(300);
  return { success: true, data: mockInvestmentStats };
}

export async function markNotificationRead(id: string): Promise<ApiResponse<null>> {
  await delay(200);
  const item = mockNotifications.find(n => n.id === id);
  if (item) item.isRead = true;
  return { success: true, data: null };
}

export async function markAllNotificationsRead(): Promise<ApiResponse<null>> {
  await delay(200);
  mockNotifications.forEach(n => { n.isRead = true; });
  return { success: true, data: null };
}
