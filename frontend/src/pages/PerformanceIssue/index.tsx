import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App,
  Input, Tooltip, Popconfirm,
} from 'antd';
import {
  SearchOutlined,
  DownOutlined, UpOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { PerformanceIssue } from '@/types';
import { usePerformanceIssueStore } from '@/stores/performanceIssueStore';
import { useListPage } from '@/hooks/useListPage';
import { useTableHeight } from '@/hooks/useTableHeight';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import ListFilter from '@/components/ListFilter';
import {
  listContainerStyle, toolbarStyle, toolbarSpaceStyle,
  filterAreaStyle, tableWrapperStyle, paginationStyle, scrollbarTrackStyle,
  defaultTableProps,
} from '@/styles/listPage';
import '@/styles/listPage.css';
import { getColumns } from './shared/columns';
import { filterFields } from './shared/filterConfig';

const hasExpandableFields = filterFields.some(f => !f.fixed);

export default function PerformanceIssueList() {
  const navigate = useNavigate();
  const { issueList, listLoading, mutationLoading, fetchIssueList, removeIssue } = usePerformanceIssueStore();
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
    keyword,
    setKeyword,
    getFilteredData,
    getPaginatedData,
  } = useListPage<PerformanceIssue>({
    onFilter: (item, filterValues) => {
      if (keyword) {
        const k = keyword.toLowerCase();
        if (!item.issueNo.toLowerCase().includes(k) &&
            !item.issueTitle.toLowerCase().includes(k)) return false;
      }

      if (filterValues.issueType && item.issueType !== filterValues.issueType) return false;
      if (filterValues.severity && item.severity !== filterValues.severity) return false;
      if (filterValues.status && item.status !== filterValues.status) return false;
      if (filterValues.handler && item.handler !== filterValues.handler) return false;

      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchIssueList(); }, [fetchIssueList]);

  const filteredData = getFilteredData(issueList);
  const paginatedData = getPaginatedData(filteredData);

  const handleResetAll = () => {
    handleReset();
    setKeyword('');
  };

  // 详情
  const handleDetail = (record: PerformanceIssue) => {
    navigate(`/contract/performance/issues/detail/${record.id}`);
  };

  // 编辑
  const handleEdit = (record: PerformanceIssue) => {
    navigate(`/contract/performance/issues/edit/${record.id}`);
  };

  // 删除
  const handleDelete = async (record: PerformanceIssue) => {
    try {
      await removeIssue(record.id);
      message.success('删除成功');
    } catch {
      // 错误已在Store中处理
    }
  };

  const columns = getColumns(handleDetail, handleEdit, (record) => {
    // 删除操作需要Popconfirm确认
  });

  // 修改操作列，添加Popconfirm
  columns[columns.length - 1] = {
    ...columns[columns.length - 1],
    render: (_, record) => {
      const canEdit = record.status !== 'resolved' && record.status !== 'escalated';
      const canDelete = record.status === 'pending';
      return (
        <Space>
          <a onClick={() => handleDetail(record)}>详情</a>
          {canEdit && <a onClick={() => handleEdit(record)}>编辑</a>}
          {canDelete && (
            <Popconfirm
              title="确认删除该问题记录？"
              onConfirm={() => handleDelete(record)}
              okText="确认"
              cancelText="取消"
            >
              <a>删除</a>
            </Popconfirm>
          )}
        </Space>
      );
    },
  };

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Tooltip title="关键字查询：问题编号、问题标题">
              <Input
                placeholder="问题编号/问题标题"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onPressEnter={handleFilter}
                allowClear
                style={{ width: 260 }}
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleResetAll}>重置</Button>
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
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/contract/performance/issues/create')}>
              新建问题
            </Button>
          </Space>
        </Space>
      </div>

      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={filterFields} expanded={filterExpanded} />
      </div>

      <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
        <Table
          {...defaultTableProps}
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
    </div>
  );
}