// 合作单位管理列表页

import { useEffect, useCallback, useState, useRef } from 'react';
import { App, Button, Space, Table, Empty, Input, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined, SearchOutlined } from '@ant-design/icons';
import { useCooperationStore } from '@/stores/cooperationStore';
import { useListPage } from '@/hooks/useListPage';
import { useTableHeight } from '@/hooks/useTableHeight';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import ListFilter from '@/components/ListFilter';
import {
  listContainerStyle,
  toolbarStyle,
  toolbarSpaceStyle,
  filterAreaStyle,
  tableWrapperStyle,
  paginationStyle,
  scrollbarTrackStyle,
  defaultTableProps,
} from '@/styles/listPage';
import '@/styles/listPage.css';
import { UnitModal, UnitDetailModal } from './components';
import { getColumns, filterConfig } from './shared';

import type { CooperationUnit } from '@/types';

export default function CooperationUnit() {
  const { message, modal } = App.useApp();
  const {
    units,
    listLoading,
    mutationLoading,
    fetchUnits,
    addUnit,
    editUnit,
    removeUnit,
    toggleUnitStatus,
  } = useCooperationStore();

  // 详情弹窗状态
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailItem, setDetailItem] = useState<CooperationUnit | null>(null);

  // 列表页通用状态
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
    keyword,
    setKeyword,
    selectedRowKeys,
    setSelectedRowKeys,
    modalOpen,
    modalMode,
    currentItem,
    openModal,
    closeModal,
    getFilteredData,
    getPaginatedData,
  } = useListPage<CooperationUnit>({
    defaultPageSize: 20,
    onFilter: (item, filters, kw) => {
      // 关键字搜索
      if (kw) {
        const lowerKw = kw.toLowerCase();
        const matchName = item.unitName.toLowerCase().includes(lowerKw);
        const matchNo = item.unitNo.toLowerCase().includes(lowerKw);
        const matchCode = (item.creditCode || '').toLowerCase().includes(lowerKw);
        if (!matchName && !matchNo && !matchCode) return false;
      }

      // 单位类型筛选
      if (filters.unitType && item.unitType !== filters.unitType) return false;

      // 状态筛选
      if (filters.status && item.status !== filters.status) return false;

      // 所属行业筛选
      if (filters.industry && item.industry !== filters.industry) return false;

      // 联系人筛选
      if (filters.contactPerson && !item.contactPerson?.includes(filters.contactPerson as string)) return false;

      // 联系电话筛选
      if (filters.contactPhone && !item.contactPhone?.includes(filters.contactPhone as string)) return false;

      return true;
    },
  });

  // 表格高度自适应
  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  // 初始化加载
  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  // 筛选后的数据
  const filteredData = getFilteredData(units);
  const paginatedData = getPaginatedData(filteredData);
  const hasFilter = keyword || Object.keys(filterValues).some(key => filterValues[key]);

  // 打开详情弹窗
  const handleView = useCallback((unit: CooperationUnit) => {
    setDetailItem(unit);
    setDetailModalOpen(true);
  }, []);

  // 关闭详情弹窗
  const handleCloseDetailModal = useCallback(() => {
    setDetailModalOpen(false);
    setDetailItem(null);
  }, []);

  // 打开新建弹窗
  const handleCreate = useCallback(() => {
    openModal('create');
  }, [openModal]);

  // 打开编辑弹窗
  const handleEdit = useCallback((unit: CooperationUnit) => {
    openModal('edit', unit);
  }, [openModal]);

  // 删除确认
  const handleDelete = useCallback((unit: CooperationUnit) => {
    modal.confirm({
      title: '确认删除',
      content: `确定要删除单位"${unit.unitName}"吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await removeUnit(unit.id);
          message.success('删除成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  }, [modal, removeUnit, message]);

  // 批量删除
  const handleBatchDelete = useCallback(async () => {
    for (const key of selectedRowKeys) {
      await removeUnit(key as string);
    }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    setSelectedRowKeys([]);
  }, [selectedRowKeys, removeUnit, message, setSelectedRowKeys]);

  // 启用/禁用确认
  const handleToggleStatus = useCallback((unit: CooperationUnit) => {
    const action = unit.status === 'enabled' ? '禁用' : '启用';
    modal.confirm({
      title: `确认${action}`,
      content: `确定要${action}单位"${unit.unitName}"吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await toggleUnitStatus(unit.id);
          message.success(`${action}成功`);
        } catch {
          // Store 已设置 error
        }
      },
    });
  }, [modal, toggleUnitStatus, message]);

  // 弹窗确定事件
  const handleModalOk = useCallback(async (values: CooperationUnit) => {
    try {
      if (modalMode === 'create') {
        await addUnit(values);
        message.success('创建成功');
      } else if (modalMode === 'edit' && currentItem) {
        await editUnit(currentItem.id, values);
        message.success('编辑成功');
      }
      closeModal();
    } catch {
      // Store 已设置 error
    }
  }, [modalMode, currentItem, addUnit, editUnit, message, closeModal]);

  // 列定义
  const columns = getColumns({
    onView: handleView,
    onEdit: handleEdit,
    onDelete: handleDelete,
    onToggleStatus: handleToggleStatus,
  });

  return (
    <div ref={containerRef} style={listContainerStyle}>
      {/* 顶部操作区 */}
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            {/* 关键字搜索：单位名称、单位编号、统一社会信用代码 */}
            <Tooltip title="关键字查询：单位名称、编号、信用代码">
              <Input
                placeholder="单位名称/编号/信用代码"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                style={{ width: 200 }}
                allowClear
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {filterConfig.some(f => !f.fixed) && (
              <Button
                type="link"
                icon={filterExpanded ? <UpOutlined /> : <DownOutlined />}
                onClick={() => setFilterExpanded(!filterExpanded)}
              >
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

      {/* 筛选区 */}
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter
          ref={filterFormRef}
          fields={filterConfig}
          expanded={filterExpanded}
        />
      </div>

      {/* 中部内容区 */}
      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
          rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
          columns={columns}
          dataSource={paginatedData}
          loading={listLoading}
          scroll={{ x: 'max-content' }}
          locale={{
            emptyText: hasFilter ? (
              <Empty description="未找到符合条件的单位" />
            ) : (
              <Empty description="暂无单位数据" />
            ),
          }}
        />
      </div>

      {/* 横向滚动条轨道 */}
      <div ref={scrollbarTrackRef} className="scrollbarTrack" style={scrollbarTrackStyle}>
        <div ref={spacerRef} style={{ height: 1 }} />
      </div>

      {/* 底部分页区 */}
      <div ref={bottomRef} style={paginationStyle}>
        <span style={{ marginRight: 8 }}>
          共 {filteredData.length} 条记录
        </span>
        <Button
          size="small"
          disabled={current === 1}
          onClick={() => handlePageChange(1, pageSize)}
        >
          首页
        </Button>
        <Button
          size="small"
          disabled={current === 1}
          onClick={() => handlePageChange(current - 1, pageSize)}
        >
          上一页
        </Button>
        <span style={{ marginLeft: 8 }}>
          第 {current} / {Math.ceil(filteredData.length / pageSize) || 1} 页
        </span>
        <Button
          size="small"
          disabled={current >= Math.ceil(filteredData.length / pageSize)}
          onClick={() => handlePageChange(current + 1, pageSize)}
        >
          下一页
        </Button>
        <Button
          size="small"
          disabled={current >= Math.ceil(filteredData.length / pageSize)}
          onClick={() => handlePageChange(Math.ceil(filteredData.length / pageSize), pageSize)}
        >
          末页
        </Button>
      </div>

      {/* 新建/编辑弹窗 */}
      <UnitModal
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        confirmLoading={mutationLoading}
        onOk={handleModalOk}
        onCancel={closeModal}
      />

      {/* 详情弹窗 */}
      <UnitDetailModal
        open={detailModalOpen}
        item={detailItem}
        onCancel={handleCloseDetailModal}
      />
    </div>
  );
}