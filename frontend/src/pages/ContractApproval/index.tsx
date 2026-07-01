/**
 * 合同审批 - 列表页
 * 功能：显示所有合同列表，支持待发起、草稿、审批中、已完成、已终止等状态筛选
 * 规范：使用 ListFilter 组件、useTableHeight Hook、useListPage Hook、列表页样式常量
 */
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, Tabs, Modal, App, Pagination, Input, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, UpOutlined, DownOutlined, SearchOutlined } from '@ant-design/icons';
import { useContractStore } from '../../stores/contractStore';
import { useTableHeight } from '../../hooks/useTableHeight';
import { useHorizontalScroll } from '../../hooks/useHorizontalScroll';
import { useListPage } from '../../hooks/useListPage';
import ListFilter from '../../components/ListFilter';
import { listContainerStyle, tabsStyle, toolbarStyle, toolbarSpaceStyle, filterAreaStyle, tableWrapperStyle, paginationStyle, scrollbarTrackStyle, defaultTableProps } from '../../styles/listPage';
import '../../styles/listPage.css';
import type { Contract, ContractStatus } from '../../types';
import { getTabItemsWithCount, type ActiveTab } from './shared/constants';
import { getColumns } from './shared/columns';
import { filterFields } from './shared/filterConfig';

export default function ContractApprovalList() {
  const navigate = useNavigate();
  const { message, modal } = App.useApp();
  const { contracts, listLoading, fetchContracts, deleteContract, withdrawContract, activeTab, setActiveTab } = useContractStore();
  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  // 使用 useListPage Hook 管理列表页通用状态
  const {
    current,
    pageSize,
    filterExpanded,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,
    handlePageChange,
    keyword,
    setKeyword,
    selectedRowKeys,
    setSelectedRowKeys,
    clearSelectedRowKeys,
    getFilteredData,
    getPaginatedData,
  } = useListPage<Contract>({
    defaultPageSize: 20,
    onFilter: (item, _filterValues, kw) => {
      if (!kw) return true;
      const kwLower = kw.toLowerCase();
      return item.contractNo.toLowerCase().includes(kwLower) || item.contractName.toLowerCase().includes(kwLower);
    },
  });

  // 特殊状态：选择待发起合同弹窗
  const [selectDraftModalOpen, setSelectDraftModalOpen] = useState(false);
  const [draftSearch, setDraftSearch] = useState('');

  // 筛选后的合同列表（排除起草中状态，只显示审批相关的）
  const filteredContracts = contracts.filter(c => c.status !== 'drafting');

  // 计算各状态数量
  const statusCounts: Record<ActiveTab, number> = {
    all: filteredContracts.length,
    pending_approval: filteredContracts.filter(c => c.status === 'pending_approval').length,
    draft: filteredContracts.filter(c => c.status === 'draft').length,
    pending: filteredContracts.filter(c => c.status === 'pending').length,
    completed: filteredContracts.filter(c => c.status === 'completed').length,
    terminated: filteredContracts.filter(c => c.status === 'terminated').length,
  };

  // 生成带数量的 Tab 配置
  const tabItems = getTabItemsWithCount(statusCounts);

  // 初始化加载数据
  useEffect(() => {
    fetchContracts();
  }, [fetchContracts]);

  // 切换标签页
  const handleTabChange = (key: string) => {
    setActiveTab(key as ContractStatus | 'all');
    clearSelectedRowKeys(); // 清空选中行
    handlePageChange(1, pageSize);
  };

  // 删除单条合同
  const handleDelete = async (id: string) => {
    const success = await deleteContract(id);
    if (success) {
      message.success('删除成功');
      setSelectedRowKeys(selectedRowKeys.filter(k => k !== id));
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
          await deleteContract(id as string);
        }
        message.success('批量删除成功');
        clearSelectedRowKeys();
      },
    });
  };

  // 撤回合同
  const handleWithdraw = async (id: string) => {
    const result = await withdrawContract(id);
    if (result) {
      message.success('撤回成功');
    } else {
      message.error('撤回失败');
    }
  };

  // 新建合同审批 - 打开选择待发起合同弹窗
  const handleNewApproval = () => {
    setSelectDraftModalOpen(true);
  };

  // 选择待发起合同后跳转
  const handleSelectDraft = (contractId: string) => {
    setSelectDraftModalOpen(false);
    navigate(`/contract/approval/edit/${contractId}`);
  };

  // 页面跳转方法
  const handleEdit = (id: string) => { navigate(`/contract/approval/edit/${id}`); };
  const handleDetail = (id: string) => { navigate(`/contract/approval/detail/${id}`); };
  const handleEditContent = (id: string) => { navigate(`/contract/draft/content/${id}?from=approval`); };

  // 表格列配置
  const columns = getColumns({
    onDetail: handleDetail,
    onEdit: handleEdit,
    onEditContent: handleEditContent,
    onDelete: handleDelete,
    onWithdraw: handleWithdraw,
  });

  // 根据标签页过滤数据
  const displayContracts = activeTab === 'all' ? filteredContracts : filteredContracts.filter(c => c.status === activeTab);

  // 关键字过滤（使用 useListPage 的 getFilteredData）
  const keywordFilteredContracts = useMemo(() => {
    return getFilteredData(displayContracts);
  }, [displayContracts, getFilteredData]);

  // 待发起的合同列表（用于新建弹窗）
  const pendingApprovalContracts = contracts.filter(c => c.status === 'pending_approval');
  const filteredDraftContracts = pendingApprovalContracts.filter(c => !draftSearch || c.contractNo.toLowerCase().includes(draftSearch.toLowerCase()) || c.contractName.toLowerCase().includes(draftSearch.toLowerCase()));

  // 分页数据（使用 useListPage 的 getPaginatedData）
  const paginatedData = useMemo(() => {
    return getPaginatedData(keywordFilteredContracts);
  }, [keywordFilteredContracts, getPaginatedData]);

  // 判断是否存在可展开的筛选字段
  const hasExpandableFields = filterFields.some(f => !f.fixed);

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
              <Button type="link" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} onClick={() => setFilterExpanded(!filterExpanded)}>
                {filterExpanded ? '收起筛选' : '展开筛选'}
              </Button>
            )}
          </Space>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleNewApproval}>新建审批</Button>
            <Button danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0} onClick={handleBatchDelete}>批量删除</Button>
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
      <div ref={bottomRef} style={{ ...paginationStyle, justifyContent: 'space-between' }}>
        <Space size="large">
          <span>共 {keywordFilteredContracts.length} 条</span>
          <span>
            当页合计: ¥{paginatedData
              .reduce((sum, c) => sum + (c.amount?.signAmount || 0), 0)
              .toLocaleString()}
          </span>
          <span>
            总计: ¥{keywordFilteredContracts
              .reduce((sum, c) => sum + (c.amount?.signAmount || 0), 0)
              .toLocaleString()}
          </span>
        </Space>
        <Pagination
          size="small"
          current={current}
          pageSize={pageSize}
          total={keywordFilteredContracts.length}
          onChange={handlePageChange}
          showSizeChanger
          pageSizeOptions={[10, 20, 50]}
          locale={{ items_per_page: '条/页' }}
        />
      </div>

      {/* 选择待发起合同弹窗 */}
      <Modal
        title="选择待发起合同"
        open={selectDraftModalOpen}
        onCancel={() => setSelectDraftModalOpen(false)}
        footer={null}
        width={700}
        destroyOnHidden
      >
        <div style={{ marginBottom: 16 }}>
          <Input.Search
            placeholder="搜索合同编号或名称"
            value={draftSearch}
            onChange={(e) => setDraftSearch(e.target.value)}
            style={{ width: 300 }}
          />
        </div>
        {filteredDraftContracts.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', padding: 24 }}>
            暂无待发起的合同，请先在"合同起草"模块起草合同正文
          </div>
        ) : (
          <Table
            dataSource={filteredDraftContracts}
            rowKey="id"
            pagination={false}
            size="small"
            columns={[
              { title: '合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 140 },
              { title: '合同名称', dataIndex: 'contractName', key: 'contractName', width: 200 },
              { title: '合同类型', dataIndex: 'contractType', key: 'contractType', width: 100 },
              { title: '字数', dataIndex: 'contentWordCount', key: 'contentWordCount', width: 80, render: (v: number) => v || 0 },
              {
                title: '操作',
                key: 'action',
                width: 100,
                render: (_: unknown, record: Contract) => (
                  <Button type="primary" size="small" onClick={() => handleSelectDraft(record.id)}>发起审批</Button>
                ),
              },
            ]}
            scroll={{ y: 300 }}
          />
        )}
      </Modal>
    </div>
  );
}
