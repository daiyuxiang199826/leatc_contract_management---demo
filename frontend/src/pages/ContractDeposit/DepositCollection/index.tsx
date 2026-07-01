import { useEffect, useRef, useCallback } from 'react';
import { Table, Button, Space, Pagination, App, Empty, Input } from 'antd';
import { PlusOutlined, DeleteOutlined, SearchOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { PerformanceDepositCollection } from '@/types';
import { usePerformanceDepositCollectionStore } from '@/stores/performanceDepositCollectionStore';
import { useListPage } from '@/hooks/useListPage';
import { useTableHeight } from '@/hooks/useTableHeight';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import ListFilter from '@/components/ListFilter';
import {
  listContainerStyle, toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, scrollbarTrackStyle, paginationStyle,
  defaultTableProps,
} from '@/styles/listPage';
import '@/styles/listPage.css';
import { collectionFilterConfig, getCollectionColumns } from './shared';
import { CollectionModal, CollectionDetailModal } from './components';

// 判断是否有可展开的筛选字段
const hasExpandableFields = collectionFilterConfig.some(f => !f.fixed);

export default function DepositCollectionList() {
  const { message, modal } = App.useApp();
  const {
    collections,
    listLoading,
    mutationLoading,
    fetchCollections,
    addCollection,
    editCollection,
    removeCollection,
  } = usePerformanceDepositCollectionStore();

  // 使用 useListPage Hook 管理列表页状态
  const {
    current,
    pageSize,
    handlePageChange,
    filterExpanded,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,
    keyword,
    setKeyword,
    selectedRowKeys,
    setSelectedRowKeys,
    clearSelectedRowKeys,
    modalOpen,
    modalMode,
    currentItem,
    openModal,
    closeModal,
    getFilteredData,
    getPaginatedData,
  } = useListPage<PerformanceDepositCollection>({
    defaultPageSize: 20,
    onFilter: (item, filterValues, kw) => {
      // 关键字筛选
      if (kw) {
        const k = kw.toLowerCase();
        if (!item.contractNo.toLowerCase().includes(k) &&
            !item.contractName.toLowerCase().includes(k)) {
          return false;
        }
      }
      // 签约方筛选
      if (filterValues.partyB && !item.partyB.includes(filterValues.partyB as string)) {
        return false;
      }
      // 收取日期范围筛选
      if (filterValues.collectionDateStart && item.collectionDate < filterValues.collectionDateStart as string) {
        return false;
      }
      if (filterValues.collectionDateEnd && item.collectionDate > filterValues.collectionDateEnd as string) {
        return false;
      }
      // 收取状态筛选
      if (filterValues.status && item.status !== filterValues.status) {
        return false;
      }
      return true;
    },
  });

  // 使用 useTableHeight Hook 获取自适应高度
  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();

  // 使用 useHorizontalScroll Hook 同步横向滚动条
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  // 加载列表数据
  useEffect(() => {
    fetchCollections();
  }, [fetchCollections]);

  // 获取筛选和分页后的数据
  const filteredData = getFilteredData(collections);
  const paginatedData = getPaginatedData(filteredData);
  const total = filteredData.length;

  // 查看详情
  const handleDetail = (record: PerformanceDepositCollection) => {
    openModal('view', record);
  };

  // 编辑收取登记
  const handleEdit = (record: PerformanceDepositCollection) => {
    openModal('edit', record);
  };

  // 删除收取登记
  const handleDelete = (record: PerformanceDepositCollection) => {
    modal.confirm({
      title: '确认删除',
      content: `确定要删除收取编号「${record.collectionNo}」的记录吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        await removeCollection(record.id);
        message.success('删除成功');
        fetchCollections();
      },
    });
  };

  // 新建收取登记
  const handleCreate = () => {
    openModal('create', null);
  };

  // 弹窗提交
  const handleModalOk = async (
    data: Omit<PerformanceDepositCollection, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    if (modalMode === 'create') {
      await addCollection(data);
    } else if (modalMode === 'edit' && currentItem) {
      await editCollection(currentItem.id, data);
    }
    closeModal();
    fetchCollections();
  };

  // 批量删除
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) return;
    modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 条记录吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        for (const key of selectedRowKeys) {
          await removeCollection(key as string);
        }
        message.success('批量删除成功');
        clearSelectedRowKeys();
        fetchCollections();
      },
    });
  };

  // 列配置
  const columns = getCollectionColumns(handleDetail, handleEdit, handleDelete);

  // 空状态判断
  const hasFilter = keyword || Object.keys(collectionFilterConfig).length > 0;

  return (
    <div ref={containerRef} style={listContainerStyle}>
      {/* ① 工具栏区 */}
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Input
              prefix={<SearchOutlined />}
              placeholder="合同编号/名称"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onPressEnter={handleFilter}
              allowClear
              style={{ width: 240 }}
            />
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {hasExpandableFields && (
              <Button
                type="link"
                icon={filterExpanded ? <UpOutlined /> : <DownOutlined />}
                onClick={() => setFilterExpanded(!filterExpanded)}
              >
                {filterExpanded ? '收起' : '展开'}
              </Button>
            )}
          </Space>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>收取登记</Button>
            <Button
              danger
              icon={<DeleteOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleBatchDelete}
            >
              批量删除
            </Button>
          </Space>
        </Space>
      </div>

      {/* ② 筛选区域 */}
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter
          ref={filterFormRef}
          config={collectionFilterConfig}
          expanded={filterExpanded}
        />
      </div>

      {/* ③ 内容区域 */}
      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
          columns={columns}
          dataSource={paginatedData}
          loading={listLoading}
          scroll={{ x: 'max-content' }}
          locale={{
            emptyText: <Empty description={hasFilter ? '未找到匹配数据' : '暂无收取记录'} />,
          }}
        />
      </div>

      {/* ④ 横向滚动条轨道 */}
      <div ref={scrollbarTrackRef} className="scrollbarTrack" style={scrollbarTrackStyle} />

      {/* ⑤ 分页区域 */}
      <div ref={bottomRef} style={paginationStyle}>
        <Pagination
          size="small"
          current={current}
          pageSize={pageSize}
          total={total}
          showSizeChanger
          showQuickJumper
          showTotal={(t) => `共 ${t} 条`}
          pageSizeOptions={[10, 20, 50]}
          onChange={handlePageChange}
        />
      </div>

      {/* ⑥ 收取登记/编辑弹窗（view 模式不显示） */}
      {modalMode !== 'view' && (
        <CollectionModal
          open={modalOpen}
          mode={modalMode}
          initialValues={currentItem}
          onOk={handleModalOk}
          onCancel={closeModal}
          confirmLoading={mutationLoading}
        />
      )}

      {/* ⑦ 收取详情弹窗（仅 view 模式显示） */}
      {modalMode === 'view' && currentItem && (
        <CollectionDetailModal
          open={modalOpen}
          data={currentItem}
          onCancel={closeModal}
        />
      )}
    </div>
  );
}