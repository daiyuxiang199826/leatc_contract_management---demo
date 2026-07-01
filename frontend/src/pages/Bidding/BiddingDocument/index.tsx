import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App, Input, Tooltip,
} from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined, SearchOutlined } from '@ant-design/icons';
import type { BiddingDocument } from '../../../types';
import { useBiddingDocumentStore } from '../../../stores/biddingDocumentStore';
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
import { getDocumentColumns } from './shared/columns';
import { documentFilterFields } from './shared/filterConfig';
import { DocumentModal } from './components';

export default function DocumentList() {
  const navigate = useNavigate();
  const { documents, listLoading, fetchDocuments, addDocument, updateDocument, removeDocument } = useBiddingDocumentStore();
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
  } = useListPage<BiddingDocument>({
    onFilter: (item, filterValues, kw) => {
      const f = filterValues;
      // 关键字筛选：招标文件编号、招标文件名称
      if (kw && !item.documentNo.includes(kw) && !item.documentName.includes(kw)) return false;
      // 招标方式筛选
      if (f.biddingMethod && item.biddingMethod !== f.biddingMethod) return false;
      // 采购类型筛选
      if (f.procurementType && item.procurementType !== f.procurementType) return false;
      // 有无保证金筛选
      if (f.hasDeposit !== undefined && f.hasDeposit !== null && f.hasDeposit !== '') {
        if (String(item.hasDeposit) !== f.hasDeposit) return false;
      }
      // 招标状态筛选
      if (f.biddingStatus && item.biddingStatus !== f.biddingStatus) return false;
      // 单据状态筛选
      if (f.status && item.status !== f.status) return false;
      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchDocuments(); }, [fetchDocuments]);

  const filteredData = getFilteredData(documents);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) { await removeDocument(key as string); }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    setSelectedRowKeys([]);
  };

  const handleModalOk = async (data: Partial<BiddingDocument>) => {
    if (modalMode === 'create') {
      await addDocument(data);
      message.success('创建成功');
    } else if (modalMode === 'edit' && currentItem) {
      await updateDocument(currentItem.id, data);
      message.success('更新成功');
    }
    closeModal();
  };

  const handleDelete = async (id: string) => {
    await removeDocument(id);
    message.success('删除成功');
  };

  // 查看详情（跳转详情页）
  const handleView = (item: BiddingDocument) => {
    navigate(`/contract/bidding/document/detail/${item.id}`);
  };

  const columns = getDocumentColumns(
    handleView,
    (item) => openModal('edit', item),
    handleDelete
  );

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            {/* 关键字搜索：招标文件编号、招标文件名称 */}
            <Tooltip title="关键字查询：招标文件编号、名称">
              <Input
                placeholder="招标文件编号/名称"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                style={{ width: 200 }}
                allowClear
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {documentFilterFields.some(f => !f.fixed) && (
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
        <ListFilter ref={filterFormRef} fields={documentFilterFields} expanded={filterExpanded} />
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

      <DocumentModal
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
      />
    </div>
  );
}