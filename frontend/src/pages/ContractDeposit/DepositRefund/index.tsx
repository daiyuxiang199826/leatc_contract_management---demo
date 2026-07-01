import { useEffect, useRef } from 'react';
import { Table, Button, Space, Pagination, App, Empty, Input } from 'antd';
import { PlusOutlined, DeleteOutlined, SearchOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { PerformanceDepositRefund } from '@/types';
import { usePerformanceDepositRefundStore } from '@/stores/performanceDepositRefundStore';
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
import { refundFilterConfig, getRefundColumns } from './shared';
import { RefundModal, RefundDetailModal } from './components';

// 判断是否有可展开的筛选字段
const hasExpandableFields = refundFilterConfig.some(f => !f.fixed);

export default function DepositRefundList() {
  const { message, modal } = App.useApp();
  const {
    refunds,
    listLoading,
    mutationLoading,
    fetchRefunds,
    addRefund,
    editRefund,
    removeRefund,
  } = usePerformanceDepositRefundStore();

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
  } = useListPage<PerformanceDepositRefund>({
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
      // 退还日期范围筛选
      if (filterValues.refundDateStart && item.refundDate < filterValues.refundDateStart as string) {
        return false;
      }
      if (filterValues.refundDateEnd && item.refundDate > filterValues.refundDateEnd as string) {
        return false;
      }
      // 退还状态筛选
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
    fetchRefunds();
  }, [fetchRefunds]);

  // 获取筛选和分页后的数据
  const filteredData = getFilteredData(refunds);
  const paginatedData = getPaginatedData(filteredData);
  const total = filteredData.length;

  // 计算合计金额
  const currentPageRefundTotal = paginatedData.reduce((sum, item) => sum + item.currentRefundAmount, 0);
  const totalRefundAmount = filteredData.reduce((sum, item) => sum + item.currentRefundAmount, 0);

  // 查看详情
  const handleDetail = (record: PerformanceDepositRefund) => {
    openModal('view', record);
  };

  // 编辑退还登记
  const handleEdit = (record: PerformanceDepositRefund) => {
    openModal('edit', record);
  };

  // 删除退还登记
  const handleDelete = (record: PerformanceDepositRefund) => {
    modal.confirm({
      title: '确认删除',
      content: `确定要删除退还编号「${record.refundNo}」的记录吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        await removeRefund(record.id);
        message.success('删除成功');
        fetchRefunds();
      },
    });
  };

  // 新建退还登记
  const handleCreate = () => {
    openModal('create', null);
  };

  // 弹窗提交
  const handleModalOk = async (
    data: Omit<PerformanceDepositRefund, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    if (modalMode === 'create') {
      await addRefund(data);
    } else if (modalMode === 'edit' && currentItem) {
      await editRefund(currentItem.id, data);
    }
    closeModal();
    fetchRefunds();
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
          await removeRefund(key as string);
        }
        message.success('批量删除成功');
        clearSelectedRowKeys();
        fetchRefunds();
      },
    });
  };

  // 列配置
  const columns = getRefundColumns(handleDetail, handleEdit, handleDelete);

  // 空状态判断
  const hasFilter = keyword || Object.keys(refundFilterConfig).length > 0;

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
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>退还登记</Button>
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
          config={refundFilterConfig}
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
            emptyText: <Empty description={hasFilter ? '未找到匹配数据' : '暂无退还记录'} />,
          }}
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={7}>
                  当页合计
                </Table.Summary.Cell>
                <Table.Summary.Cell index={7} align="right">
                  {currentPageRefundTotal.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Table.Summary.Cell>
                <Table.Summary.Cell index={8} colSpan={2} />
              </Table.Summary.Row>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={7}>
                  总计
                </Table.Summary.Cell>
                <Table.Summary.Cell index={7} align="right">
                  {totalRefundAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Table.Summary.Cell>
                <Table.Summary.Cell index={8} colSpan={2} />
              </Table.Summary.Row>
            </Table.Summary>
          )}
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

      {/* ⑥ 退还登记/编辑弹窗（view 模式不显示） */}
      {modalMode !== 'view' && (
        <RefundModal
          open={modalOpen}
          mode={modalMode}
          initialValues={currentItem}
          onOk={handleModalOk}
          onCancel={closeModal}
          confirmLoading={mutationLoading}
        />
      )}

      {/* ⑦ 退还详情弹窗（仅 view 模式显示） */}
      {modalMode === 'view' && currentItem && (
        <RefundDetailModal
          open={modalOpen}
          data={currentItem}
          onCancel={closeModal}
        />
      )}
    </div>
  );
}