// 字典项表格组件（树+表布局右侧表格）

import { useEffect, useCallback, useMemo, useState } from 'react';
import { Table, Button, Tag, Space, Popconfirm, Empty, Pagination, App, Input, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined, SearchOutlined } from '@ant-design/icons';
import { useDictionaryStore } from '@/stores/dictionaryStore';
import { useListPage } from '@/hooks/useListPage';
import ListFilter from '@/components/ListFilter';
import {
  toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, paginationStyle, scrollbarTrackStyle,
  defaultTableProps,
} from '@/styles/listPage';
import '@/styles/listPage.css';
import type { DictionaryItem } from '@/types';
import type { RefObject } from 'react';
import { DICTIONARY_STATUS_COLOR } from '../shared/constants';
import { filterFields } from '../shared/filterConfig';
import { DictionaryItemModal, TreeDictionaryModal } from './';
import type { TreeModalMode } from '../shared/types';

interface DictionaryItemTableProps {
  topRef: RefObject<HTMLDivElement>;
  filterRef: RefObject<HTMLDivElement>;
  wrapperRef: RefObject<HTMLDivElement>;
  bottomRef: RefObject<HTMLDivElement>;
  scrollbarTrackRef: RefObject<HTMLDivElement>;
  spacerRef: RefObject<HTMLDivElement>;
}

export default function DictionaryItemTable({
  topRef,
  filterRef,
  wrapperRef,
  bottomRef,
  scrollbarTrackRef,
  spacerRef,
}: DictionaryItemTableProps) {
  const { message } = App.useApp();
  const {
    selectedCategory,
    items,
    itemsLoading,
    mutationLoading,
    removeItem,
    toggleItemStatus,
    addItem,
    editItem,
  } = useDictionaryStore();

  // 判断是否为树形字典
  const isTreeDictionary = selectedCategory?.type === 'tree';

  // 使用 useListPage Hook 管理列表页状态
  const {
    current,
    pageSize,
    handlePageChange,
    filterExpanded,
    filterValues,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,
    selectedRowKeys,
    setSelectedRowKeys,
    clearSelectedRowKeys,
    keyword,
    setKeyword,
    getFilteredData,
    getPaginatedData,
    modalOpen,
    modalMode,
    currentItem,
    openModal,
    closeModal,
  } = useListPage<DictionaryItem>({
    onFilter: (item, filterValues, kw) => {
      const f = filterValues;
      // 关键字筛选：字典项名称、字典项值
      if (kw && !item.name.includes(kw) && !item.value.includes(kw)) return false;
      // 状态筛选
      if (f.status && item.status !== f.status) return false;
      // 系统内置筛选
      if (f.isSystem === 'true' && !item.isSystem) return false;
      if (f.isSystem === 'false' && item.isSystem) return false;
      return true;
    },
  });

  // 树形字典弹窗状态（独立管理，用于 addChild 模式）
  const [treeModalOpen, setTreeModalOpen] = useState(false);
  const [treeModalMode, setTreeModalMode] = useState<TreeModalMode>('create');
  const [treeCurrentItem, setTreeCurrentItem] = useState<DictionaryItem | undefined>();
  const [treeParentId, setTreeParentId] = useState<string | undefined>();

  // 初始化加载（分类变化时）
  useEffect(() => {
    if (selectedCategory) {
      clearSelectedRowKeys();
    }
  }, [selectedCategory, clearSelectedRowKeys]);

  const filteredData = getFilteredData(items);
  const paginatedData = getPaginatedData(filteredData);

  // 查看字典项
  const handleView = useCallback((item: DictionaryItem) => {
    openModal('view', item);
  }, [openModal]);

  // 编辑字典项
  const handleEdit = useCallback((item: DictionaryItem) => {
    openModal('edit', item);
  }, [openModal]);

  // 删除字典项
  const handleDelete = useCallback(async (item: DictionaryItem) => {
    try {
      await removeItem(item.id);
      message.success('删除成功');
    } catch {
      // Store 已设置 error
    }
  }, [removeItem, message]);

  // 启用/停用字典项
  const handleToggleStatus = useCallback(async (item: DictionaryItem) => {
    const newStatus = item.status === 'enabled' ? 'disabled' : 'enabled';
    try {
      await toggleItemStatus(item.id, newStatus);
      message.success('状态更新成功');
    } catch {
      // Store 已设置 error
    }
  }, [toggleItemStatus, message]);

  // 批量删除
  const handleBatchDelete = useCallback(async () => {
    for (const key of selectedRowKeys) {
      await removeItem(key as string);
    }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  }, [selectedRowKeys, removeItem, message, clearSelectedRowKeys]);

  // 新建字典项
  const handleCreate = useCallback(() => {
    if (isTreeDictionary) {
      setTreeModalMode('create');
      setTreeCurrentItem(undefined);
      setTreeParentId(undefined);
      setTreeModalOpen(true);
    } else {
      openModal('create');
    }
  }, [isTreeDictionary, openModal]);

  // 添加子节点（树形字典）
  const handleAddChild = useCallback((parentId: string) => {
    setTreeModalMode('addChild');
    setTreeCurrentItem(undefined);
    setTreeParentId(parentId);
    setTreeModalOpen(true);
  }, []);

  // 平铺字典弹窗确定事件
  const handleFlatModalOk = useCallback(async (values: Record<string, unknown>) => {
    try {
      if (modalMode === 'create') {
        await addItem(values as Omit<DictionaryItem, 'id'>);
        message.success('创建成功');
      } else if (modalMode === 'edit' && currentItem) {
        await editItem(currentItem.id, values as Partial<DictionaryItem>);
        message.success('编辑成功');
      }
      closeModal();
    } catch {
      // Store 已设置 error
    }
  }, [modalMode, currentItem, addItem, editItem, message, closeModal]);

  // 树形字典弹窗确定事件
  const handleTreeModalOk = useCallback(async (values: Record<string, unknown>) => {
    try {
      if (treeModalMode === 'create' || treeModalMode === 'addChild') {
        await addItem(values as Omit<DictionaryItem, 'id'>);
        message.success('创建成功');
      } else if (treeModalMode === 'edit' && treeCurrentItem) {
        await editItem(treeCurrentItem.id, values as Partial<DictionaryItem>);
        message.success('编辑成功');
      }
      setTreeModalOpen(false);
      setTreeCurrentItem(undefined);
      setTreeParentId(undefined);
    } catch {
      // Store 已设置 error
    }
  }, [treeModalMode, treeCurrentItem, addItem, editItem, message]);

  // 关闭树形字典弹窗
  const handleCloseTreeModal = useCallback(() => {
    setTreeModalOpen(false);
    setTreeCurrentItem(undefined);
    setTreeParentId(undefined);
  }, []);

  // 表格列定义
  const columns: ColumnsType<DictionaryItem> = useMemo(() => {
    const baseColumns: ColumnsType<DictionaryItem> = [
      {
        title: '序号',
        dataIndex: 'sortOrder',
        key: 'sortOrder',
        width: 60,
        align: 'center',
      },
      {
        title: '字典项名称',
        dataIndex: 'name',
        key: 'name',
        width: 200,
      },
      {
        title: '字典项值',
        dataIndex: 'value',
        key: 'value',
        width: 150,
      },
      {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        width: 100,
        render: (status: string) => (
          <Tag color={DICTIONARY_STATUS_COLOR[status]}>
            {status === 'enabled' ? '启用' : '停用'}
          </Tag>
        ),
      },
      {
        title: '系统内置',
        dataIndex: 'isSystem',
        key: 'isSystem',
        width: 100,
        render: (isSystem: boolean) => (
          <Tag color={isSystem ? 'orange' : 'default'}>
            {isSystem ? '是' : '否'}
          </Tag>
        ),
      },
      {
        title: '备注',
        dataIndex: 'remark',
        key: 'remark',
        ellipsis: true,
      },
      {
        title: '操作',
        key: 'action',
        fixed: 'right',
        width: isTreeDictionary ? 240 : 180,
        render: (_, record) => (
          <Space size="small">
            <Button type="link" size="small" onClick={() => handleView(record)}>
              查看
            </Button>
            <Button type="link" size="small" onClick={() => handleEdit(record)}>
              编辑
            </Button>
            {isTreeDictionary && (
              <Button type="link" size="small" onClick={() => handleAddChild(record.id)}>
                添加子节点
              </Button>
            )}
            {record.isSystem ? (
              <Button
                type="link"
                size="small"
                onClick={() => handleToggleStatus(record)}
                loading={mutationLoading}
              >
                {record.status === 'enabled' ? '停用' : '启用'}
              </Button>
            ) : (
              <Popconfirm
                title="确定删除该字典项吗?"
                onConfirm={() => handleDelete(record)}
                okText="确定"
                cancelText="取消"
              >
                <Button type="link" size="small" danger loading={mutationLoading}>
                  删除
                </Button>
              </Popconfirm>
            )}
          </Space>
        ),
      },
    ];

    // 树形字典添加父级字段列
    if (isTreeDictionary) {
      baseColumns.splice(3, 0, {
        title: '父级字典项',
        dataIndex: 'parentId',
        key: 'parentId',
        width: 150,
        render: (parentId: string | undefined) => {
          if (!parentId) return '-';
          const parentItem = items.find(item => item.id === parentId);
          return parentItem?.name || '-';
        },
      });
    }

    return baseColumns;
  }, [isTreeDictionary, items, mutationLoading, handleView, handleEdit, handleDelete, handleToggleStatus, handleAddChild]);

  // 空状态判断（使用 filterValues 而不是直接访问 ref）
  const hasFilter = keyword !== '' || Object.values(filterValues).some(v => v !== undefined && v !== '' && v !== null);

  // 是否存在可展开筛选字段
  const hasExpandableFields = filterFields.some(f => !f.fixed);

  // 未选择分类时显示提示
  if (!selectedCategory) {
    return (
      <div ref={wrapperRef} style={tableWrapperStyle}>
        <Empty description="请选择字典分类" image={Empty.PRESENTED_IMAGE_SIMPLE} />
      </div>
    );
  }

  return (
    <>
      {/* 工具栏区 */}
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            {/* 分类标题 */}
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1d39c4' }}>
              {selectedCategory.name} - 字典项列表
            </span>
            {/* 关键字搜索：字典项名称、字典项值 */}
            <Tooltip title="关键字查询：字典项名称、值">
              <Input
                placeholder="名称/值"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                style={{ width: 160 }}
                allowClear
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {hasExpandableFields && (
              <Button type="link" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} onClick={() => setFilterExpanded(!filterExpanded)}>
                {filterExpanded ? '收起筛选' : '展开筛选'}
              </Button>
            )}
          </Space>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新建</Button>
            <Button danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0} onClick={handleBatchDelete}>批量删除</Button>
          </Space>
        </Space>
      </div>

      {/* 筛选区域 */}
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={filterFields} expanded={filterExpanded} />
      </div>

      {/* 内容区域 */}
      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
          rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
          columns={columns}
          dataSource={paginatedData}
          loading={itemsLoading}
          scroll={{ x: 'max-content' }}
          locale={{
            emptyText: <Empty description={hasFilter ? '未找到匹配数据' : '暂无字典项'} />,
          }}
        />
      </div>

      {/* 横向滚动条轨道 */}
      <div ref={scrollbarTrackRef} className="scrollbarTrack" style={scrollbarTrackStyle}>
        <div ref={spacerRef} style={{ height: 1 }} />
      </div>

      {/* 分页区域 */}
      <div ref={bottomRef} style={paginationStyle}>
        <Pagination
          size="small"
          current={current}
          pageSize={pageSize}
          total={filteredData.length}
          showSizeChanger
          showTotal={(total) => `共 ${total} 条`}
          pageSizeOptions={[10, 20, 50]}
          onChange={handlePageChange}
          locale={{ items_per_page: '条/页' }}
        />
      </div>

      {/* 平铺字典弹窗 */}
      {!isTreeDictionary && (
        <DictionaryItemModal
          open={modalOpen}
          mode={modalMode}
          item={currentItem}
          confirmLoading={mutationLoading}
          onOk={handleFlatModalOk}
          onCancel={closeModal}
        />
      )}

      {/* 树形字典弹窗 */}
      {isTreeDictionary && (
        <TreeDictionaryModal
          open={treeModalOpen}
          mode={treeModalMode}
          item={treeCurrentItem}
          parentId={treeParentId}
          confirmLoading={mutationLoading}
          onOk={handleTreeModalOk}
          onCancel={handleCloseTreeModal}
        />
      )}
    </>
  );
}