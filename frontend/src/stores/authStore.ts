import { create } from 'zustand';
import type { User } from '../types';
import { login, logout, getCurrentUser } from '../api/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (username: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
}

const getStoredAuth = () => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  let user: User | null = null;
  if (userStr) {
    try {
      user = JSON.parse(userStr);
    } catch {
      user = null;
    }
  }
  return { token, user };
};

export const useAuthStore = create<AuthState>((set) => ({
  ...getStoredAuth(),
  isLoading: false,
  error: null,

  login: async (username: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await login(username);
      set({
        user: response.data,
        token: localStorage.getItem('token'),
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '登录失败',
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await logout();
      set({ user: null, token: null, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const response = await getCurrentUser();
      if (response.data) {
        set({
          user: response.data,
          token: localStorage.getItem('token'),
        });
      }
    } catch (error) {
      console.error('检查登录状态失败:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  updateProfile: (data: Partial<User>) => {
    const currentUser = useAuthStore.getState().user;
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...data };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    set({ user: updatedUser });
  },
}));