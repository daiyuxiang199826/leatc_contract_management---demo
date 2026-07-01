import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Button, Space, Pagination, App,
  Input, Tooltip, Modal,
} from 'antd';
import {
  PlusOutlined, SearchOutlined,
} from '@ant-design/icons';
import type { ContractReceipt } from '../../../types';
import { useContractReceiptStore } from '../../../stores/contractReceiptStore';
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
import { getColumns, formatAmount } from './shared/columns';
import { filterFields } from './shared/filterConfig';
import ContractReceiptModal from './components/ContractReceiptModal';

export default function ContractReceiptRecordList() {
  const navigate = useNavigate();
  const { receipts, listLoading, mutationLoading, fetchReceipts, addReceipt, editReceipt } = useContractReceiptStore();
  const { message } = App.useApp();

  const {
    current,
    pageSize,
    handlePageChange,
    filterFormRef,
    handleFilter,
    handleReset,
    keyword,
    setKeyword,
    getFilteredData,
    getPaginatedData,
  } = useListPage<ContractReceipt>({
    onFilter: (item, filterValues) => {
      if (keyword) {
        const k = keyword.toLowerCase();
        if (!item.receiptNo.toLowerCase().includes(k) &&
            !item.contractNo.toLowerCase().includes(k) &&
            !item.contractName.toLowerCase().includes(k)) return false;
      }

      if (filterValues.status && item.status !== filterValues.status) return false;

      return true;
    },
  });

  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  // 弹窗状态
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [currentItem, setCurrentItem] = useState<ContractReceipt | null>(null);

  useEffect(() => { fetchReceipts(); }, [fetchReceipts]);

  const filteredData = getFilteredData(receipts);
  const paginatedData = getPaginatedData(filteredData);

  const pageTotal = paginatedData.reduce((sum, d) => sum + d.receivedAmount, 0);
  const grandTotal = filteredData.reduce((sum, d) => sum + d.receivedAmount, 0);

  const handleResetAll = () => {
    handleReset();
    setKeyword('');
  };

  // 打开弹窗
  const openModal = (mode: 'create' | 'edit', record?: ContractReceipt) => {
    setModalMode(mode);
    setCurrentItem(record || null);
    setModalOpen(true);
  };

  // 弹窗提交
  const handleModalOk = async (values: unknown) => {
    try {
      if (modalMode === 'create') {
        await addReceipt(values as Parameters<typeof addReceipt>[0]);
        message.success('创建成功');
      } else if (currentItem) {
        await editReceipt(currentItem.id, values as Parameters<typeof editReceipt>[1]);
        message.success('更新成功');
      }
      setModalOpen(false);
    } catch {
      // 错误已在 store 中处理
    }
  };

  const columns = getColumns(navigate, openModal);

  return (
    <div ref={containerRef} style={listContainerStyle}>
      <div ref={topRef} style={toolbarStyle}>
        <Space style={toolbarSpaceStyle}>
          <Space>
            <Tooltip title="关键字查询：收款编号、合同编号、合同名称">
              <Input
                placeholder="收款编号/合同编号/合同名称"
                prefix={<SearchOutlined />}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onPressEnter={handleFilter}
                allowClear
                style={{ width: 280 }}
              />
            </Tooltip>
            <Button type="primary" onClick={handleFilter}>筛选</Button>
            <Button onClick={handleResetAll}>重置</Button>
          </Space>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal('create')}>新建收款</Button>
          </Space>
        </Space>
      </div>

      <div ref={filterRef} style={filterAreaStyle}>
        <ListFilter ref={filterFormRef} fields={filterFields} expanded />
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ fontSize: 13, color: '#666' }}>
            当页合计：<span style={{ fontWeight: 500 }}>{formatAmount(pageTotal)}</span> 元
            <span style={{ margin: '0 16px' }}>|</span>
            总计：<span style={{ fontWeight: 500 }}>{formatAmount(grandTotal)}</span> 元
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

      {/* 新建/编辑弹窗 */}
      <Modal
        title={modalMode === 'create' ? '新建收款' : '编辑收款'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        width={800}
        destroyOnHidden
      >
        <ContractReceiptModal
          mode={modalMode}
          initialValues={currentItem}
          onOk={handleModalOk}
          onCancel={() => setModalOpen(false)}
          loading={mutationLoading}
        />
      </Modal>
    </div>
  );
}
