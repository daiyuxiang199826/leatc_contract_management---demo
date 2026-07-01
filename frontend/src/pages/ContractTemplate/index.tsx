import { useState, useEffect, useRef } from 'react';
import { Table, Button, Space, Pagination, App, Input, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined, SearchOutlined } from '@ant-design/icons';
import type { ContractTemplate } from '../../types';
import { useContractTemplateStore } from '../../stores/contractTemplateStore';
import { useTableHeight } from '../../hooks/useTableHeight';
import { useHorizontalScroll } from '../../hooks/useHorizontalScroll';
import { useListPage } from '../../hooks/useListPage';
import ListFilter from '../../components/ListFilter';
import {
  listContainerStyle, toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, scrollbarTrackStyle, paginationStyle,
  defaultTableProps,
} from '../../styles/listPage';
import '../../styles/listPage.css';
import { TemplateModal, PreviewModal } from './components';
import { filterFields } from './shared/filterConfig';
import { getColumns } from './shared/columns';

// 判断是否存在可展开的筛选字段
const hasExpandableFields = filterFields.some(f => !f.fixed);

export default function ContractTemplatePage() {
  const { templates, listLoading, fetchTemplates, addTemplate, updateTemplate, removeTemplate, copyTemplate, toggleStatus } = useContractTemplateStore();
  const { message: msg } = App.useApp();

  const {
    current, pageSize, handlePageChange,
    filterExpanded, filterFormRef, setFilterExpanded, handleFilter, handleReset,
    selectedRowKeys, setSelectedRowKeys, clearSelectedRowKeys,
    modalOpen, modalMode, currentItem, openModal, closeModal,
    keyword, setKeyword,
    getFilteredData, getPaginatedData,
  } = useListPage<ContractTemplate>({
    onFilter: (item, filterValues, kw) => {
      const f = filterValues;
      // 关键字筛选：范本名称
      if (kw && !item.name.includes(kw)) return false;
      if (f.contractType && item.contractType !== f.contractType) return false;
      if (f.status && item.status !== f.status) return false;
      return true;
    },
  });

  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<ContractTemplate | null>(null);

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchTemplates(); }, [fetchTemplates]);

  const filteredData = getFilteredData(templates);
  const paginatedData = getPaginatedData(filteredData);

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) { await removeTemplate(key as string); }
    msg.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  };

  const handleModalOk = async (data: Partial<ContractTemplate>) => {
    if (modalMode === 'create') {
      await addTemplate(data);
      msg.success('创建成功');
    } else if (modalMode === 'edit' && currentItem) {
      await updateTemplate(currentItem.id, data);
      msg.success('更新成功');
    }
    closeModal();
  };

  const handleCopy = async (id: string) => {
    try {
      await copyTemplate(id);
      msg.success('复制成功');
    } catch {
      msg.error('复制失败');
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    try {
      await toggleStatus(id);
      msg.success(currentStatus === 'enabled' ? '已停用' : '已启用');
    } catch {
      msg.error('操作失败');
    }
  };

  const handleDelete = async (id: string) => {
    await removeTemplate(id);
    msg.success('删除成功');
  };

  const openPreview = (item: ContractTemplate) => {
    setPreviewItem(item);
    setPreviewModalOpen(true);
  };

  const columns = getColumns({
    onView: (record) => openModal('view', record),
    onPreview: openPreview,
    onEdit: (record) => openModal('edit', record),
    onCopy: handleCopy,
    onToggleStatus: handleToggleStatus,
    onDelete: handleDelete,
  });

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            {/* 关键字搜索：范本名称 */}
            <Tooltip title="关键字查询：范本名称">
              <Input
                placeholder="范本名称"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                style={{ width: 200 }}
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
            <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal('create')}>新建范本</Button>
            <Button danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0} onClick={handleBatchDelete}>批量删除</Button>
          </Space>
        </Space>
      </div>
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={filterFields} expanded={filterExpanded} />
      </div>
      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
          rowSelection={{ selectedRowKeys, onChange: (keys) => setSelectedRowKeys(keys) }}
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

      <TemplateModal
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
      />

      <PreviewModal
        open={previewModalOpen}
        item={previewItem}
        onCancel={() => { setPreviewModalOpen(false); setPreviewItem(null); }}
      />
    </div>
  );
}
