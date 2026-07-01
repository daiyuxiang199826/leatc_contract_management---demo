import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, Pagination, App } from 'antd';
import type { FormInstance } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { AwardNotice } from '../../../types';
import { useBiddingAwardNoticeStore } from '../../../stores/biddingAwardNoticeStore';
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
import { getBiddingAwardNoticeColumns } from './shared/columns';
import { biddingAwardNoticeFilterFields } from './shared/filterConfig';
import { BiddingAwardNoticeModal } from './components';

export default function BiddingAwardNoticeList() {
  const navigate = useNavigate();
  const { awardNotices, listLoading, fetchBiddingAwardNotices, addBiddingAwardNotice, updateBiddingAwardNotice, removeBiddingAwardNotice } = useBiddingAwardNoticeStore();
  const { message } = App.useApp();
  const formRef = useRef<FormInstance>(null);

  const {
    current,
    pageSize,
    handlePageChange,
    filterExpanded,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,
    selectedRowKeys, setSelectedRowKeys, clearSelectedRowKeys,
    modalOpen, modalMode, currentItem, openModal, closeModal,
    getFilteredData,
    getPaginatedData,
  } = useListPage<AwardNotice>({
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

  useEffect(() => { fetchBiddingAwardNotices(); }, [fetchBiddingAwardNotices]);

  const filteredData = getFilteredData(awardNotices);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) { await removeBiddingAwardNotice(key as string); }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  };

  const handleModalOk = async (values: unknown) => {
    const submitData = values as Partial<AwardNotice>;
    if (modalMode === 'create') {
      await addBiddingAwardNotice(submitData);
      message.success('创建成功');
    } else if (modalMode === 'edit' && currentItem) {
      await updateBiddingAwardNotice(currentItem.id, submitData);
      message.success('更新成功');
    }
    closeModal();
  };

  const handleDelete = async (id: string) => {
    await removeBiddingAwardNotice(id);
    message.success('删除成功');
  };

  const handleView = (item: AwardNotice) => {
    navigate(`/contract/bidding/award-notice/detail/${item.id}`);
  };

  const handleEdit = (item: AwardNotice) => {
    openModal('edit', item);
  };

  const columns = getBiddingAwardNoticeColumns(handleView, handleEdit, handleDelete);

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {biddingAwardNoticeFilterFields.some(f => !f.fixed) && (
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
        <ListFilter ref={filterFormRef} fields={biddingAwardNoticeFilterFields} expanded={filterExpanded} />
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

      <BiddingAwardNoticeModal
        ref={formRef}
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
      />
    </div>
  );
}