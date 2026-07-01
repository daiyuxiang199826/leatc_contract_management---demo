/**
 * 合同起草 - 列表页
 * 功能：显示起草中状态的合同列表，支持新建合同、编辑正文
 * 规范：使用 ListFilter 组件、useTableHeight Hook、列表页样式常量、useListPage Hook
 */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, Tabs, Modal, App, Pagination, Input, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, UpOutlined, DownOutlined, SearchOutlined } from '@ant-design/icons';
import { useContractStore } from '../../stores/contractStore';
import { useTableHeight } from '../../hooks/useTableHeight';
import { useHorizontalScroll } from '../../hooks/useHorizontalScroll';
import { useListPage } from '../../hooks/useListPage';
import ListFilter from '../../components/ListFilter';
import {
  listContainerStyle,
  tabsStyle,
  toolbarStyle,
  toolbarSpaceStyle,
  filterAreaStyle,
  tableWrapperStyle,
  paginationStyle,
  scrollbarTrackStyle,
  defaultTableProps,
} from '../../styles/listPage';
import { type ActiveTab } from './shared/constants';
import { getColumns } from './shared/columns';
import { filterFields } from './shared/filterConfig';
import { TemplateModal, PreviewModal } from './components';
import type { Contract, ContractTemplate } from '../../types';

// 引入列表页样式
import '../../styles/listPage.css';

// 判断是否存在可展开的筛选字段
const hasExpandableFields = filterFields.some(f => !f.fixed);

export default function ContractDraftList() {
  const navigate = useNavigate();
  const { message, modal } = App.useApp();
  const {
    contracts,
    templates,
    listLoading,
    fetchContracts,
    fetchTemplates,
    removeContract,
    activeTab,
    setActiveTab,
  } = useContractStore();
  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  // 使用 useListPage Hook 管理通用状态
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
    getFilteredData,
    getPaginatedData,
  } = useListPage<Contract>({
    onFilter: (item, filterValues, kw) => {
      // 只显示起草中和待发起状态
      if (item.status !== 'drafting' && item.status !== 'pending_approval') return false;

      // 关键字过滤（OR 逻辑，不区分大小写）
      if (kw) {
        const k = kw.toLowerCase();
        if (!item.contractNo.toLowerCase().includes(k) &&
            !item.contractName.toLowerCase().includes(k)) return false;
      }

      // 根据标签页过滤
      if (activeTab !== 'all' && item.status !== activeTab) return false;

      // 筛选表单过滤
      if (filterValues.contractType && item.contractType !== filterValues.contractType) return false;

      return true;
    },
  });

  // 特殊弹窗状态（范本选择、预览）
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<ContractTemplate | null>(null);

  // 初始化加载数据
  useEffect(() => {
    fetchContracts();
    fetchTemplates();
  }, [fetchContracts, fetchTemplates]);

  // 切换标签页
  const handleTabChange = (key: string) => {
    setActiveTab(key as ActiveTab);
    clearSelectedRowKeys();
    handlePageChange(1, pageSize);
  };

  // 删除单条合同
  const handleDelete = async (id: string) => {
    const success = await removeContract(id);
    if (success) {
      message.success('删除成功');
      setSelectedRowKeys(selectedRowKeys.filter((k) => k !== id));
    } else {
      message.error('删除失败');
    }
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要删除的合同');
      return;
    }
    modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 条合同吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        for (const id of selectedRowKeys) {
          await removeContract(id as string);
        }
        message.success('批量删除成功');
        clearSelectedRowKeys();
      },
    });
  };

  // 新建合同 - 打开范本选择弹窗
  const handleNewContract = () => {
    setTemplateModalOpen(true);
  };

  // 选择范本后跳转到正文起草页
  const handleTemplateSelect = (templateId: string | null) => {
    setTemplateModalOpen(false);
    if (templateId === 'blank') {
      // 不使用范本，跳转到空白编辑器
      navigate('/contract/draft/content/new?mode=blank');
    } else if (templateId === 'import') {
      // 导入本地文件
      navigate('/contract/draft/content/new?mode=import');
    } else {
      // 选择范本，携带范本ID
      navigate(`/contract/draft/content/new?mode=template&templateId=${templateId}`);
    }
  };

  // 下载范本
  const handleDownloadTemplate = (template: ContractTemplate) => {
    // 创建 HTML 内容并触发下载
    const content = template.content || '<p>请在此输入合同正文内容...</p>';
    const blob = new Blob(
      [
        `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${template.name}</title>
  <style>
    body { font-family: "Microsoft YaHei", sans-serif; padding: 40px; line-height: 1.8; }
  </style>
</head>
<body>
  <h1 style="text-align: center;">${template.name}</h1>
  <p style="text-align: center; color: #666;">合同类型：${template.contractType}</p>
  <hr />
  ${content}
</body>
</html>
    `,
      ],
      { type: 'text/html;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${template.name}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    message.success('范本下载成功');
  };

  // 预览范本
  const handlePreviewTemplate = (template: ContractTemplate) => {
    setPreviewTemplate(template);
    setPreviewModalOpen(true);
  };

  // 编辑正文
  const handleEditContent = (id: string) => {
    navigate(`/contract/draft/content/${id}`);
  };

  // 发起审批（跳转到合同审批模块）
  const handleStartApproval = (id: string) => {
    navigate(`/contract/approval/edit/${id}`);
  };

  // 获取表格列配置
  const columns = getColumns({
    onEditContent: handleEditContent,
    onDelete: handleDelete,
    onStartApproval: handleStartApproval,
  });

  // 筛选后的合同列表
  const filteredContracts = getFilteredData(contracts);

  // Tab 带数量
  const draftingCount = contracts.filter((c) => c.status === 'drafting').length;
  const tabItems = [
    { key: 'drafting', label: `起草中 (${draftingCount})` },
    { key: 'all', label: `全部 (${filteredContracts.length})` },
  ];

  // 分页数据
  const paginatedData = getPaginatedData(filteredContracts);

  return (
    <div style={listContainerStyle} ref={containerRef}>
      {/* Tab 区域 */}
      <div ref={topRef} style={tabsStyle}>
        <Tabs
          size="small"
          items={tabItems}
          activeKey={activeTab}
          onChange={handleTabChange}
        />
      </div>

      {/* 工具栏区域 */}
      <div style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Tooltip title="关键字查询：合同编号、合同名称">
              <Input
                placeholder="合同编号/合同名称"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onPressEnter={handleFilter}
                allowClear
                style={{ width: 240 }}
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {hasExpandableFields && (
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
            <Button type="primary" icon={<PlusOutlined />} onClick={handleNewContract}>
              新建合同
            </Button>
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

      {/* 筛选区域 */}
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={filterFields} expanded={filterExpanded} />
      </div>

      {/* 表格区域 */}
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

      {/* 横向滚动条轨道 */}
      <div ref={scrollbarTrackRef} className="scrollbarTrack" style={scrollbarTrackStyle}>
        <div ref={spacerRef} style={{ height: 1 }} />
      </div>

      {/* 分页区域 */}
      <div ref={bottomRef} style={paginationStyle}>
        <Pagination
          size="small"
          current={current}
          pageSize={pageSize}
          total={filteredContracts.length}
          onChange={handlePageChange}
          showSizeChanger
          pageSizeOptions={[10, 20, 50]}
          showTotal={(total) => `共 ${total} 条`}
          locale={{ items_per_page: '条/页' }}
        />
      </div>

      {/* 选择合同范本弹窗 */}
      <TemplateModal
        open={templateModalOpen}
        templates={templates}
        onCancel={() => setTemplateModalOpen(false)}
        onSelect={handleTemplateSelect}
        onPreview={handlePreviewTemplate}
        onDownload={handleDownloadTemplate}
      />

      {/* 范本预览弹窗 */}
      <PreviewModal
        open={previewModalOpen}
        template={previewTemplate}
        onCancel={() => setPreviewModalOpen(false)}
        onDownload={handleDownloadTemplate}
        onSelect={(template) => {
          setPreviewModalOpen(false);
          setTemplateModalOpen(false);
          handleTemplateSelect(template.id);
        }}
      />
    </div>
  );
}
