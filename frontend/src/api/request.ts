import axios from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// 创建axios实例
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 从localStorage获取token
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response;
    // 如果返回的是标准格式
    if (data.success !== undefined) {
      if (data.success) {
        return data;
      }
      return Promise.reject(new Error(data.message || '请求失败'));
    }
    // 否则直接返回data
    return response.data;
  },
  (error) => {
    // 处理HTTP错误
    const message = error.response?.data?.message || error.message || '网络错误';
    console.error('API Error:', message);
    return Promise.reject(error);
  }
);

export default request;