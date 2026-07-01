import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, Pagination, App, Input, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined, SearchOutlined } from '@ant-design/icons';
import type { BiddingClarification } from '../../../types';
import { useBiddingClarificationStore } from '../../../stores/biddingClarificationStore';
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
import { getClarificationColumns } from './shared/columns';
import { clarificationFilterFields } from './shared/filterConfig';
import { ClarificationModal } from './components';

export default function ClarificationList() {
  const navigate = useNavigate();
  const { clarifications, listLoading, fetchClarifications, addClarification, updateClarification, removeClarification } = useBiddingClarificationStore();
  const { message } = App.useApp();

  const {
    current,
    pageSize,
    handlePageChange,
    filterExpanded,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,
    selectedRowKeys,
    setSelectedRowKeys,
    modalOpen,
    modalMode,
    currentItem,
    openModal,
    closeModal,
    keyword,
    setKeyword,
    getFilteredData,
    getPaginatedData,
  } = useListPage<BiddingClarification>({
    onFilter: (item, filterValues, kw) => {
      const f = filterValues;
      // 关键字筛选：文件编号、文件名称
      if (kw && !item.documentNo.includes(kw) && !item.documentName.includes(kw)) return false;
      // 所属项目筛选
      if (f.projectId && item.projectId !== f.projectId) return false;
      // 发布日期筛选
      if (f.publishDate && item.publishDate !== (f.publishDate as { format: (f: string) => string }).format('YYYY-MM-DD')) return false;
      // 单据状态筛选
      if (f.status && item.status !== f.status) return false;
      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchClarifications(); }, [fetchClarifications]);

  const filteredData = getFilteredData(clarifications);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) { await removeClarification(key as string); }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    setSelectedRowKeys([]);
  };

  const handleModalOk = async (values: Record<string, unknown>) => {
    const selectedDoc = mockBiddingDocuments.find(d => d.id === values.biddingDocumentId);
    const submitData = {
      ...values,
      publishDate: (values.publishDate as { format: (f: string) => string })?.format('YYYY-MM-DD'),
      biddingDocumentName: selectedDoc?.documentName || '',
      projectName: selectedDoc?.projectName || '',
      projectId: values.biddingDocumentId,
    };
    if (modalMode === 'create') {
      await addClarification(submitData);
      message.success('创建成功');
    } else if (modalMode === 'edit' && currentItem) {
      await updateClarification(currentItem.id, submitData);
      message.success('更新成功');
    }
    closeModal();
  };

  const handleDelete = async (id: string) => {
    await removeClarification(id);
    message.success('删除成功');
  };

  // 查看详情（跳转详情页）
  const handleView = (item: BiddingClarification) => {
    navigate(`/contract/bidding/clarification/detail/${item.id}`);
  };

  const columns = getClarificationColumns(
    handleView,
    (item) => openModal('edit', item),
    handleDelete
  );

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            {/* 关键字搜索：文件编号、文件名称 */}
            <Tooltip title="关键字查询：文件编号、名称">
              <Input
                placeholder="文件编号/名称"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                style={{ width: 200 }}
                allowClear
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {clarificationFilterFields.some(f => !f.fixed) && (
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
        <ListFilter ref={filterFormRef} fields={clarificationFilterFields} expanded={filterExpanded} />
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

      <ClarificationModal
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
      />
    </div>
  );
}
