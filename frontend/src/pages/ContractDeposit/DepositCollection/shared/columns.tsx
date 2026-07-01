import { Button, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { PerformanceDepositCollection } from '@/types';
import { COLLECTION_STATUS_MAP, COLLECTION_STATUS_COLOR } from './constants';

// 金额格式化函数
const formatAmount = (amount: number, options?: { showSymbol?: boolean }) => {
  const formatted = amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return options?.showSymbol ? `¥${formatted}` : formatted;
};

/**
 * 履约保证金收取列表列配置
 */
export const getCollectionColumns = (
  onDetail: (record: PerformanceDepositCollection) => void,
  onEdit: (record: PerformanceDepositCollection) => void,
  onDelete: (record: PerformanceDepositCollection) => void
): ColumnsType<PerformanceDepositCollection> => [
  {
    title: '收取编号',
    dataIndex: 'collectionNo',
    key: 'collectionNo',
    width: 140,
    fixed: 'left',
    render: (text: string, record) => (
      <Button type="link" onClick={() => onDetail(record)}>
        {text}
      </Button>
    ),
  },
  {
    title: '关联合同编号',
    dataIndex: 'contractNo',
    key: 'contractNo',
    width: 140,
  },
  {
    title: '关联合同名称',
    dataIndex: 'contractName',
    key: 'contractName',
    width: 200,
    ellipsis: true,
  },
  {
    title: '签约方（乙方）',
    dataIndex: 'partyB',
    key: 'partyB',
    width: 180,
    ellipsis: true,
  },
  {
    title: '合同约定保证金金额（元）',
    dataIndex: 'contractDepositAmount',
    key: 'contractDepositAmount',
    width: 180,
    align: 'right',
    render: (value: number) => formatAmount(value, { showSymbol: false }),
  },
  {
    title: '实际收取金额（元）',
    dataIndex: 'actualCollectionAmount',
    key: 'actualCollectionAmount',
    width: 160,
    align: 'right',
    render: (value: number) => formatAmount(value, { showSymbol: false }),
  },
  {
    title: '收取日期',
    dataIndex: 'collectionDate',
    key: 'collectionDate',
    width: 120,
    render: (text: string) => text || '-',
  },
  {
    title: '收取状态',
    dataIndex: 'status',
    key: 'status',
    width: 100,
    render: (status: keyof typeof COLLECTION_STATUS_MAP) => (
      <Tag color={COLLECTION_STATUS_COLOR[status]}>
        {COLLECTION_STATUS_MAP[status]}
      </Tag>
    ),
  },
  {
    title: '操作',
    key: 'action',
    width: 180,
    fixed: 'right',
    render: (_, record) => (
      <>
        <Button type="link" onClick={() => onDetail(record)}>
          详情
        </Button>
        <Button type="link" onClick={() => onEdit(record)}>
          编辑
        </Button>
        <Button type="link" danger onClick={() => onDelete(record)}>
          删除
        </Button>
      </>
    ),
  },
];