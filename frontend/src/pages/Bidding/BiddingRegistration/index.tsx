import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App,
} from 'antd';
import type { FormInstance } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { BiddingRegistration, RegistrationUnit } from '../../../types';
import { useBiddingRegistrationStore } from '../../../stores/biddingRegistrationStore';
import { useTableHeight } from '../../../hooks/useTableHeight';
import { useHorizontalScroll } from '../../../hooks/useHorizontalScroll';
import { useListPage } from '../../../hooks/useListPage';
import ListFilter from '../../../components/ListFilter';
import {
  listContainerStyle, toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, paginationStyle, scrollbarTrackStyle,
  defaultTableProps,
} from '../../../styles/listPage';
import '../../../styles/listPage.css';
import { mockBiddingDocuments } from './shared';
import { getRegistrationColumns } from './shared/columns';
import { registrationFilterFields } from './shared/filterConfig';
import { RegistrationModal } from './components';

export default function RegistrationList() {
  const navigate = useNavigate();
  const { registrations, listLoading, fetchRegistrations, addRegistration, updateRegistration, removeRegistration } = useBiddingRegistrationStore();
  const { message } = App.useApp();

  // 使用 useListPage Hook 管理列表页通用状态
  const {
    current, pageSize, handlePageChange,
    filterExpanded, filterFormRef, handleFilter, handleReset, setFilterExpanded,
    selectedRowKeys, setSelectedRowKeys, clearSelectedRowKeys,
    modalOpen, modalMode, currentItem, openModal, closeModal,
    getFilteredData, getPaginatedData,
  } = useListPage<BiddingRegistration>({
    onFilter: (item, filterValues) => {
      if (filterValues.biddingDocumentName && !item.biddingDocumentName.includes(filterValues.biddingDocumentName as string)) return false;
      if (filterValues.status && item.status !== filterValues.status) return false;
      return true;
    },
  });

  const modalFormRef = useRef<FormInstance>(null);

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchRegistrations(); }, [fetchRegistrations]);

  const filteredData = getFilteredData(registrations);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) { await removeRegistration(key as string); }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  };

  const handleModalOk = async (units: RegistrationUnit[], biddingDocumentId: string) => {
    const selectedDoc = mockBiddingDocuments.find(d => d.id === biddingDocumentId);
    const submitData = {
      biddingDocumentId,
      biddingDocumentName: selectedDoc?.documentName || '',
      projectId: biddingDocumentId,
      projectName: selectedDoc?.projectName || '',
      hasDeposit: selectedDoc?.hasDeposit || false,
      units,
    };
    if (modalMode === 'create') {
      await addRegistration(submitData);
    } else if (modalMode === 'edit' && currentItem) {
      await updateRegistration(currentItem.id, submitData);
    }
    closeModal();
  };

  const handleDelete = async (id: string) => {
    await removeRegistration(id);
    message.success('删除成功');
  };

  const handleView = (item: BiddingRegistration) => {
    navigate(`/contract/bidding/registration/detail/${item.id}`);
  };

  const columns = getRegistrationColumns(
    handleView,
    (item) => openModal('edit', item),
    handleDelete
  );

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {registrationFilterFields.some(f => !f.fixed) && (
              <Button type="link" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} onClick={() => setFilterExpanded(!filterExpanded)}>
                {filterExpanded ? '收起筛选' : '展开筛选'}
              </Button>
            )}
          </Space>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal('create')}>新建</Button>
            <Button danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0} onClick={handleBatchDelete}>批量删除</Button>
          </Space>
        </Space>
      </div>
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={registrationFilterFields} expanded={filterExpanded} />
      </div>
      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
          rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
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
          showSizeChanger
          showTotal={(total) => `共 ${total} 条`}
          pageSizeOptions={[10, 20, 50]}
          onChange={handlePageChange}
          locale={{ items_per_page: '条/页' }}
        />
      </div>

      <RegistrationModal
        ref={modalFormRef}
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
        biddingDocuments={mockBiddingDocuments}
      />
    </div>
  );
}
