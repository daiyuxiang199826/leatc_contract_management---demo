import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App,
  Input, Tooltip,
} from 'antd';
import {
  PlusOutlined, DeleteOutlined, SearchOutlined,
  DownOutlined, UpOutlined,
} from '@ant-design/icons';
import type { ContractChange } from '../../../types';
import { useContractChangeStore } from '../../../stores/contractChangeStore';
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
import { getColumns, renderChangeAmount } from './shared/columns';
import { filterFields } from './shared/filterConfig';

// 判断是否存在可展开的筛选字段
const hasExpandableFields = filterFields.some(f => !f.fixed);

export default function ContractChangeList() {
  const navigate = useNavigate();
  const { contractChanges, listLoading, fetchContractChanges, removeContractChange } = useContractChangeStore();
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
    selectedRowKeys,
    setSelectedRowKeys,
    clearSelectedRowKeys,
    getFilteredData,
    getPaginatedData,
  } = useListPage<ContractChange>({
    onFilter: (item, filterValues) => {
      // 关键字过滤（变更编号、合同编号、合同名称）
      if (keyword) {
        const k = keyword.toLowerCase();
        if (!item.changeNo.toLowerCase().includes(k) &&
            !item.contractNo.toLowerCase().includes(k) &&
            !item.contractName.toLowerCase().includes(k)) return false;
      }

      // 价格类型
      if (filterValues.priceType && item.priceType !== filterValues.priceType) return false;
      // 单据状态
      if (filterValues.status && item.status !== filterValues.status) return false;
      // 所属项目
      if (filterValues.projectId && item.projectName && !item.projectName.includes(filterValues.projectId as string)) return false;

      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchContractChanges(); }, [fetchContractChanges]);

  const filteredData = getFilteredData(contractChanges);
  const paginatedData = getPaginatedData(filteredData);

  // 计算当页合计和总计
  const pageTotal = paginatedData.reduce((sum, d) => sum + d.changeAmount, 0);
  const grandTotal = filteredData.reduce((sum, d) => sum + d.changeAmount, 0);

  // 重置时清空关键字
  const handleResetAll = () => {
    handleReset();
    setKeyword('');
  };

  const handleBatchDelete = async () => {
    for (const key of selectedRowKeys) {
      await removeContractChange(key as string);
    }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    clearSelectedRowKeys();
  };

  const columns = getColumns(navigate, removeContractChange, (msg) => message.success(msg));

  return (
    <div ref={containerRef} style={listContainerStyle}>
      {/* 工具栏 */}
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Tooltip title="关键字查询：变更编号、合同编号、合同名称">
              <Input
                placeholder="变更编号/合同编号/合同名称"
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
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/contract/change/create')}>新建变更</Button>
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
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
            getCheckboxProps: (record: ContractChange) => ({ disabled: record.status !== 'draft' }),
          }}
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

      {/* 底部统计和分页 */}
      <div ref={bottomRef} style={paginationStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ fontSize: 13, color: '#666' }}>
            当页合计：<span style={{ fontWeight: 500 }}>{renderChangeAmount(pageTotal)}</span> 元
            <span style={{ margin: '0 16px' }}>|</span>
            总计：<span style={{ fontWeight: 500 }}>{renderChangeAmount(grandTotal)}</span> 元
          </div>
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
    </div>
  );
}