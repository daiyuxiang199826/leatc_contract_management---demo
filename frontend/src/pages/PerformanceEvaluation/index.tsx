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
import type { PerformanceEvaluation } from '@/types';
import { usePerformanceEvaluationStore } from '@/stores/performanceEvaluationStore';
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

export default function PerformanceEvaluationList() {
  const navigate = useNavigate();
  const { evaluationList, listLoading, mutationLoading, fetchEvaluationList, removeEvaluation } = usePerformanceEvaluationStore();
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
  } = useListPage<PerformanceEvaluation>({
    onFilter: (item, filterValues) => {
      if (keyword) {
        const k = keyword.toLowerCase();
        if (!item.evaluationNo.toLowerCase().includes(k) &&
            !item.contractName.toLowerCase().includes(k)) return false;
      }

      if (filterValues.evaluationResult && item.evaluationResult !== filterValues.evaluationResult) return false;
      if (filterValues.recommendCooperation && item.recommendCooperation !== filterValues.recommendCooperation) return false;
      if (filterValues.status && item.status !== filterValues.status) return false;
      if (filterValues.evaluator && item.evaluator !== filterValues.evaluator) return false;

      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchEvaluationList(); }, [fetchEvaluationList]);

  const filteredData = getFilteredData(evaluationList);
  const paginatedData = getPaginatedData(filteredData);

  const handleResetAll = () => {
    handleReset();
    setKeyword('');
  };

  // 详情
  const handleDetail = (record: PerformanceEvaluation) => {
    navigate(`/contract/performance/evaluation/detail/${record.id}`);
  };

  // 编辑
  const handleEdit = (record: PerformanceEvaluation) => {
    navigate(`/contract/performance/evaluation/edit/${record.id}`);
  };

  // 删除
  const handleDelete = async (record: PerformanceEvaluation) => {
    try {
      await removeEvaluation(record.id);
      message.success('删除成功');
    } catch {
      // 错误已在Store中处理
    }
  };

  const columns = getColumns(handleDetail, handleEdit);

  // 修改操作列，添加Popconfirm
  columns[columns.length - 1] = {
    ...columns[columns.length - 1],
    render: (_, record) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <a onClick={() => handleDetail(record)}>详情</a>
          {canEdit && <a onClick={() => handleEdit(record)}>编辑</a>}
          {canDelete && (
            <Popconfirm
              title="确认删除该评价记录？"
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
            <Tooltip title="关键字查询：评价编号、合同名称">
              <Input
                placeholder="评价编号/合同名称"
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
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/contract/performance/evaluation/create')}>
              新建评价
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