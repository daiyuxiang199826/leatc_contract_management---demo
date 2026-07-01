import { useEffect, useRef, useState } from 'react';
import {
  Table, Button, Space, Pagination, App,
} from 'antd';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import type { DepositRefund } from '../../../types';
import { useBiddingDepositRefundStore } from '../../../stores/biddingDepositRefundStore';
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
import { getBiddingDepositRefundColumns } from './shared/columns';
import { biddingDepositRefundFilterFields } from './shared/filterConfig';
import { BiddingDepositRefundModal } from './components';

// 弹窗模式类型（仅支持退还登记模式）
type DetailModalMode = 'refund';

export default function BiddingDepositRefundList() {
  const { biddingDepositRefunds, listLoading, fetchBiddingDepositRefunds, updateBiddingDepositRefund } = useBiddingDepositRefundStore();
  const { message } = App.useApp();

  // 使用 useListPage Hook 管理分页和筛选状态
  const {
    current, pageSize, handlePageChange,
    filterExpanded, filterFormRef, setFilterExpanded, handleFilter, handleReset,
    getFilteredData, getPaginatedData,
  } = useListPage<DepositRefund>({
    onFilter: (item, filterValues) => {
      const f = filterValues;
      if (f.biddingDocumentName && !item.biddingDocumentName.includes(f.biddingDocumentName as string)) return false;
      if (f.refundStatus && item.refundStatus !== f.refundStatus) return false;
      return true;
    },
  });

  // 弹窗状态（仅退还登记模式）
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<DepositRefund | null>(null);
  const [detailMode, setDetailMode] = useState<DetailModalMode>('refund');

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  useEffect(() => { fetchBiddingDepositRefunds(); }, [fetchBiddingDepositRefunds]);

  const filteredData = getFilteredData(biddingDepositRefunds);
  const paginatedData = getPaginatedData(filteredData);

  const openRefundModal = (item: DepositRefund) => {
    setCurrentItem(item);
    setDetailMode('refund');
    setDetailModalOpen(true);
  };

  const closeModal = () => {
    setDetailModalOpen(false);
  };

  const handleModalOk = async (data: Partial<DepositRefund>) => {
    if (!currentItem) return;
    await updateBiddingDepositRefund(currentItem.id, data);
    message.success('退还登记成功');
    closeModal();
  };

  const handleForceComplete = async (item: DepositRefund) => {
    await updateBiddingDepositRefund(item.id, {
      refundStatus: 'refunded',
      refundableAmount: 0,
    });
    message.success('已强制完成');
  };

  const columns = getBiddingDepositRefundColumns(
    openRefundModal,
    handleForceComplete
  );

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleReset}>重置</Button>
            {biddingDepositRefundFilterFields.some(f => !f.fixed) && (
              <Button type="link" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} onClick={() => setFilterExpanded(!filterExpanded)}>
                {filterExpanded ? '收起筛选' : '展开筛选'}
              </Button>
            )}
          </Space>
        </Space>
      </div>
      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={biddingDepositRefundFilterFields} expanded={filterExpanded} />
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
          showSizeChanger
          showTotal={(total) => `共 ${total} 条`}
          pageSizeOptions={[10, 20, 50]}
          onChange={handlePageChange}
          locale={{ items_per_page: '条/页' }}
        />
      </div>

      <BiddingDepositRefundModal
        open={detailModalOpen}
        mode={detailMode}
        item={currentItem}
        onOk={handleModalOk}
        onCancel={closeModal}
      />
    </div>
  );
}