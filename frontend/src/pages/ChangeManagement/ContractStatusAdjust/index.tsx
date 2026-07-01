import { useEffect, useRef } from 'react';
import { Table, Button, Space, Pagination, App, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { ContractStatusAdjust } from '../../../types';
import { useContractStatusAdjustStore } from '../../../stores/contractStatusAdjustStore';
import { useTableHeight } from '../../../hooks/useTableHeight';
import { useHorizontalScroll } from '../../../hooks/useHorizontalScroll';
import { useListPage } from '../../../hooks/useListPage';
import ListFilter from '../../../components/ListFilter';
import { StatusAdjustModal } from './components';
import { getColumns, filterFields } from './shared';
import {
  listContainerStyle, toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, paginationStyle, scrollbarTrackStyle,
  defaultTableProps,
} from '../../../styles/listPage';
import '../../../styles/listPage.css';

export default function ContractStatusAdjustPage() {
  const { contractStatusAdjusts, listLoading, fetchContractStatusAdjusts, addContractStatusAdjust, editContractStatusAdjust, removeContractStatusAdjust } = useContractStatusAdjustStore();
  const { message } = App.useApp();

  const {
    current, pageSize, handlePageChange,
    filterExpanded, filterFormRef, setFilterExpanded, handleFilter, handleReset,
    selectedRowKeys, setSelectedRowKeys, clearSelectedRowKeys,
    modalOpen, modalMode, currentItem, openModal, closeModal,
    getFilteredData, getPaginatedData,
  } = useListPage<ContractStatusAdjust>({
    onFilter: (item, filterValues) => {
      const f = filterValues;
      if (f.keyword) {
        const keyword = f.keyword as string;
        if (!item.contractNo.includes(keyword) && !item.contractName.includes(keyword)) return false;
      }
      if (f.adjustNo && !item.adjustNo.includes(f.adjustNo as string)) return false;
      if (f.status && item.status !== f.status) return false;
      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchContractStatusAdjusts(); }, [fetchContractStatusAdjusts]);

  const filteredData = getFilteredData(contractStatusAdjusts);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) {
      await removeContractStatusAdjust(key as string);
    }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  };

  const handleModalOk = async (data: Record<string, unknown>) => {
    if (modalMode === 'create') {
      await addContractStatusAdjust(data);
      message.success('创建成功');
    } else if (modalMode === 'edit' && currentItem) {
      await editContractStatusAdjust(currentItem.id, data);
      message.success('更新成功');
    }
    closeModal();
  };

  const handleEdit = (record: ContractStatusAdjust) => openModal('edit', record);
  const handleView = (record: ContractStatusAdjust) => openModal('view', record);
  const handleDelete = async (record: ContractStatusAdjust) => {
    await removeContractStatusAdjust(record.id);
    message.success('删除成功');
  };

  const columns = getColumns(handleEdit, handleView, handleDelete);

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            <Button type="link" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} onClick={() => setFilterExpanded(!filterExpanded)}>
              {filterExpanded ? '收起筛选' : '展开筛选'}
            </Button>
          </Space>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal('create')}>新建</Button>
            <Popconfirm title="确认批量删除" description="删除后无法恢复" onConfirm={handleBatchDelete} okText="确认" cancelText="取消">
              <Button danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0}>批量删除</Button>
            </Popconfirm>
          </Space>
        </Space>
      </div>
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={filterFields} expanded={filterExpanded} />
      </div>
      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
          rowSelection={{ selectedRowKeys, onChange: (keys) => setSelectedRowKeys(keys), getCheckboxProps: (record: ContractStatusAdjust) => ({ disabled: record.status !== 'draft' }) }}
          columns={columns}
          dataSource={paginatedData}
          loading={listLoading}
          scroll={{ x: 'max-content' }}
        />
      </div>
      <div ref={scrollbarTrackRef} className="scrollbarTrack" style={scrollbarTrackStyle}>
        <div ref={spacerRef} style={{ height: 1 }} />
      </div>
      <div ref={bottomRef} style={paginationStyle}>
        <Pagination
          size="small"
          current={current}
          pageSize={pageSize}
          total={filteredData.length}
          onChange={handlePageChange}
          showSizeChanger
          pageSizeOptions={[10, 20, 50]}
          showTotal={(total) => `共 ${total} 条`}
          locale={{ items_per_page: '条/页' }}
        />
      </div>
      <StatusAdjustModal
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        onCancel={closeModal}
        onOk={handleModalOk}
      />
    </div>
  );
}