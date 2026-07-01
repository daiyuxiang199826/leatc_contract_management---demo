import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App,
} from 'antd';
import type { FormInstance } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { GuaranteeNotice } from '../../../types';
import { useBiddingGuaranteeNoticeStore } from '../../../stores/biddingGuaranteeNoticeStore';
import { useListPage } from '../../../hooks/useListPage';
import { useTableHeight } from '../../../hooks/useTableHeight';
import { useHorizontalScroll } from '../../../hooks/useHorizontalScroll';
import ListFilter from '../../../components/ListFilter';
import {
  listContainerStyle, toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, paginationStyle, scrollbarTrackStyle,
  defaultTableProps,
} from '../../../styles/listPage';
import '../../../styles/listPage.css';
import { mockBiddingDocuments } from './shared';
import type { ModalMode } from './shared';
import { getGuaranteeNoticeColumns } from './shared/columns';
import { guaranteeNoticeFilterFields } from './shared/filterConfig';
import { BiddingGuaranteeNoticeModal } from './components';

export default function BiddingGuaranteeNoticeList() {
  const navigate = useNavigate();
  const { guaranteeNotices, listLoading, fetchGuaranteeNotices, addGuaranteeNotice, updateGuaranteeNotice, removeGuaranteeNotice } = useBiddingGuaranteeNoticeStore();
  const { message } = App.useApp();
  const formRef = useRef<FormInstance>(null);

  const {
    current, pageSize, handlePageChange,
    filterExpanded, filterFormRef, setFilterExpanded, handleFilter, handleReset,
    selectedRowKeys, setSelectedRowKeys, clearSelectedRowKeys,
    modalOpen, modalMode, currentItem, openModal, closeModal,
    getFilteredData, getPaginatedData,
  } = useListPage<GuaranteeNotice>({
    onFilter: (item, filterValues) => {
      const f = filterValues;
      if (f.biddingDocumentName && !item.biddingDocumentName.includes(f.biddingDocumentName as string)) return false;
      if (f.status && item.status !== f.status) return false;
      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchGuaranteeNotices(); }, [fetchGuaranteeNotices]);

  const filteredData = getFilteredData(guaranteeNotices);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) { await removeGuaranteeNotice(key as string); }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  };

  const handleModalOk = async () => {
    if (!formRef.current) return;
    const values = await formRef.current.validateFields();
    const selectedDoc = mockBiddingDocuments.find(d => d.id === values.biddingDocumentId);
    const submitData = {
      ...values,
      issueDate: values.issueDate?.format('YYYY-MM-DD'),
      deadline: values.deadline?.format('YYYY-MM-DD'),
      biddingDocumentName: selectedDoc?.documentName || '',
      unitId: selectedDoc?.winnerId ?? '',
      unitName: selectedDoc?.winnerName ?? '',
    };
    if (modalMode === 'create') {
      await addGuaranteeNotice(submitData);
      message.success('创建成功');
    } else if (modalMode === 'edit' && currentItem) {
      await updateGuaranteeNotice(currentItem.id, submitData);
      message.success('更新成功');
    }
    closeModal();
  };

  const handleDelete = async (id: string) => {
    await removeGuaranteeNotice(id);
    message.success('删除成功');
  };

  // 查看详情（跳转详情页）
  const handleView = (item: GuaranteeNotice) => {
    navigate(`/contract/bidding/guarantee-notice/detail/${item.id}`);
  };

  const columns = getGuaranteeNoticeColumns(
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
            {guaranteeNoticeFilterFields.some(f => !f.fixed) && (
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
        <ListFilter ref={filterFormRef} fields={guaranteeNoticeFilterFields} expanded={filterExpanded} />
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

      <BiddingGuaranteeNoticeModal
        ref={formRef}
        open={modalOpen}
        mode={modalMode as ModalMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
        biddingDocuments={mockBiddingDocuments}
      />
    </div>
  );
}