import { useState, useCallback, useRef } from 'react';
import type { FormInstance } from 'antd';

/**
 * 列表页通用状态管理 Hook
 * 封装分页、筛选、弹窗、关键字搜索、选中行等通用状态
 */

export interface UseListPageOptions<T> {
  /** 默认分页大小，默认 20 */
  defaultPageSize?: number;
  /** 筛选处理函数 */
  onFilter?: (item: T, filterValues: Record<string, unknown>, keyword: string) => boolean;
}

export interface UseListPageReturn<T> {
  // 分页状态
  current: number;
  pageSize: number;
  setCurrent: (page: number) => void;
  setPageSize: (size: number) => void;
  handlePageChange: (page: number, size: number) => void;

  // 筛选状态
  filterExpanded: boolean;
  filterValues: Record<string, unknown>;
  filterFormRef: React.RefObject<FormInstance | null>;
  setFilterExpanded: (expanded: boolean) => void;
  handleFilter: () => void;
  handleReset: () => void;

  // 关键字搜索
  keyword: string;
  setKeyword: (keyword: string) => void;

  // 选中行
  selectedRowKeys: React.Key[];
  setSelectedRowKeys: (keys: React.Key[]) => void;
  clearSelectedRowKeys: () => void;

  // 弹窗状态
  modalOpen: boolean;
  modalMode: 'create' | 'edit' | 'view';
  currentItem: T | null;
  openModal: (mode: 'create' | 'edit' | 'view', item?: T) => void;
  closeModal: () => void;

  // 数据处理
  getFilteredData: (data: T[]) => T[];
  getPaginatedData: (data: T[]) => T[];
}

export function useListPage<T extends { id: string }>(
  options: UseListPageOptions<T> = {}
): UseListPageReturn<T> {
  const { defaultPageSize = 20, onFilter } = options;

  // 分页状态
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);

  // 筛选状态（默认收起）
  const [filterExpanded, setFilterExpanded] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, unknown>>({});
  const filterFormRef = useRef<FormInstance | null>(null);

  // 关键字搜索
  const [keyword, setKeyword] = useState('');

  // 选中行
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // 弹窗状态
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [currentItem, setCurrentItem] = useState<T | null>(null);

  // 分页处理
  const handlePageChange = useCallback((page: number, size: number) => {
    setCurrent(page);
    if (size !== pageSize) {
      setPageSize(size);
    }
  }, [pageSize]);

  // 筛选处理
  const handleFilter = useCallback(() => {
    if (filterFormRef.current) {
      setFilterValues(filterFormRef.current.getFieldsValue());
    }
    setCurrent(1);
  }, []);

  // 重置处理
  const handleReset = useCallback(() => {
    filterFormRef.current?.resetFields();
    setFilterValues({});
    setKeyword('');
    setCurrent(1);
  }, []);

  // 清空选中行
  const clearSelectedRowKeys = useCallback(() => {
    setSelectedRowKeys([]);
  }, []);

  // 打开弹窗
  const openModal = useCallback((mode: 'create' | 'edit' | 'view', item?: T) => {
    setModalMode(mode);
    setCurrentItem(item || null);
    setModalOpen(true);
  }, []);

  // 关闭弹窗
  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  // 获取筛选后的数据
  const getFilteredData = useCallback((data: T[]): T[] => {
    return data.filter((item) => {
      // 使用自定义筛选函数
      if (onFilter) {
        return onFilter(item, filterValues, keyword);
      }
      return true;
    });
  }, [filterValues, keyword, onFilter]);

  // 获取分页后的数据
  const getPaginatedData = useCallback((data: T[]): T[] => {
    return data.slice((current - 1) * pageSize, current * pageSize);
  }, [current, pageSize]);

  return {
    // 分页状态
    current,
    pageSize,
    setCurrent,
    setPageSize,
    handlePageChange,

    // 筛选状态
    filterExpanded,
    filterValues,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,

    // 关键字搜索
    keyword,
    setKeyword,

    // 选中行
    selectedRowKeys,
    setSelectedRowKeys,
    clearSelectedRowKeys,

    // 弹窗状态
    modalOpen,
    modalMode,
    currentItem,
    openModal,
    closeModal,

    // 数据处理
    getFilteredData,
    getPaginatedData,
  };
}