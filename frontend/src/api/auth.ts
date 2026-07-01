import type { User, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockUsers: Record<string, User> = {
  'admin': {
    id: '1',
    username: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: '管理员',
    email: 'admin@example.com',
    phone: '13800138001',
    department: '信息技术部',
    position: '系统管理员',
  },
  'developer': {
    id: '2',
    username: 'developer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=developer',
    role: '开发者',
    email: 'dev@example.com',
    phone: '13900139002',
    department: '研发中心',
    position: '高级工程师',
  },
  'test': {
    id: '3',
    username: 'test',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=test',
    role: '测试员',
    email: 'test@example.com',
    phone: '13700137003',
    department: '质量保障部',
    position: '测试工程师',
  },
};

export async function login(username: string): Promise<ApiResponse<User>> {
  await delay(800);

  if (!username.trim()) {
    throw new Error('请输入用户名');
  }

  let user = mockUsers[username];
  if (!user) {
    user = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      role: '开发者',
      phone: '',
      department: '',
      position: '',
    };
  }

  const token = btoa(`${user.id}:${Date.now()}`);

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return {
    success: true,
    data: user,
    message: '登录成功',
  };
}

export async function logout(): Promise<ApiResponse<null>> {
  await delay(300);
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  return {
    success: true,
    data: null,
    message: '退出成功',
  };
}

export async function getCurrentUser(): Promise<ApiResponse<User | null>> {
  await delay(200);
  const userStr = localStorage.getItem('user');
  const token = localStorage.getItem('token');

  if (!userStr || !token) {
    return {
      success: true,
      data: null,
    };
  }

  try {
    const user = JSON.parse(userStr);
    return {
      success: true,
      data: user,
    };
  } catch {
    return {
      success: true,
      data: null,
    };
  }
}
