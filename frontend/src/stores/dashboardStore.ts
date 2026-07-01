import { create } from 'zustand';
import type { TodoItem, NotificationItem, ScheduleItem, InvestmentProgress, InvestmentStats } from '../types';
import {
  getTodoList,
  getNotificationList,
  getScheduleList,
  getInvestmentProgress,
  getInvestmentStats,
  markNotificationRead,
  markAllNotificationsRead,
} from '../api/dashboard';

interface DashboardStore {
  todos: TodoItem[];
  notifications: NotificationItem[];
  schedules: ScheduleItem[];
  investmentProgress: InvestmentProgress[];
  investmentStats: InvestmentStats | null;
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  readNotification: (id: string) => Promise<void>;
  readAllNotifications: () => Promise<void>;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  todos: [],
  notifications: [],
  schedules: [],
  investmentProgress: [],
  investmentStats: null,
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const [todosRes, notifsRes, schedulesRes, progressRes, statsRes] = await Promise.all([
        getTodoList(),
        getNotificationList(),
        getScheduleList(),
        getInvestmentProgress(),
        getInvestmentStats(),
      ]);
      set({
        todos: todosRes.data,
        notifications: notifsRes.data,
        schedules: schedulesRes.data,
        investmentProgress: progressRes.data,
        investmentStats: statsRes.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '获取数据失败',
        isLoading: false,
      });
    }
  },

  readNotification: async (id) => {
    await markNotificationRead(id);
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    }));
  },

  readAllNotifications: async () => {
    await markAllNotificationsRead();
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
    }));
  },
}));
