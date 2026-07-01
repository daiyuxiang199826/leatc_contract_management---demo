import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App,
  Input, Tooltip,
} from 'antd';
import {
  SearchOutlined,
  DownOutlined, UpOutlined,
} from '@ant-design/icons';
import type { PerformanceProgress } from '@/types';
import { usePerformanceProgressStore } from '@/stores/performanceProgressStore';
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

export default function PerformanceProgressList() {
  const navigate = useNavigate();
  const { progressList, listLoading, fetchProgressList } = usePerformanceProgressStore();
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
  } = useListPage<PerformanceProgress>({
    onFilter: (item, filterValues) => {
      if (keyword) {
        const k = keyword.toLowerCase();
        if (!item.contractNo.toLowerCase().includes(k) &&
            !item.contractName.toLowerCase().includes(k)) return false;
      }

      if (filterValues.performanceStatus && item.performanceStatus !== filterValues.performanceStatus) return false;
      if (filterValues.handler && item.handler !== filterValues.handler) return false;

      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchProgressList(); }, [fetchProgressList]);

  const filteredData = getFilteredData(progressList);
  const paginatedData = getPaginatedData(filteredData);

  const handleResetAll = () => {
    handleReset();
    setKeyword('');
  };

  // 修改列配置，添加点击跳转逻辑
  const columns = getColumns().map(col => {
    if (col.key === 'contractNo') {
      return {
        ...col,
        render: (text: string, record: PerformanceProgress) => (
          <a onClick={() => navigate(`/contract/performance/progress/detail/${record.id}`)}>{text}</a>
        ),
      };
    }
    if (col.key === 'action') {
      return {
        ...col,
        render: (_: unknown, record: PerformanceProgress) => (
          <Space>
            <a onClick={() => navigate(`/contract/performance/progress/detail/${record.id}`)}>详情</a>
            <a onClick={() => navigate(`/contract/performance/progress/update/${record.id}`)}>更新进度</a>
          </Space>
        ),
      };
    }
    return col;
  });

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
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