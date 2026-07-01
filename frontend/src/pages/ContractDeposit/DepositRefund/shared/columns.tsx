import { Button, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { PerformanceDepositRefund } from '@/types';
import { REFUND_STATUS_MAP, REFUND_STATUS_COLOR } from './constants';

// 金额格式化函数
const formatAmount = (amount: number, options?: { showSymbol?: boolean }) => {
  const formatted = amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return options?.showSymbol ? `¥${formatted}` : formatted;
};

/**
 * 履约保证金退还列表列配置
 */
export const getRefundColumns = (
  onDetail: (record: PerformanceDepositRefund) => void,
  onEdit: (record: PerformanceDepositRefund) => void,
  onDelete: (record: PerformanceDepositRefund) => void
): ColumnsType<PerformanceDepositRefund> => [
  {
    title: '退还编号',
    dataIndex: 'refundNo',
    key: 'refundNo',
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
    title: '履约保证金（元）',
    dataIndex: 'contractDepositAmount',
    key: 'contractDepositAmount',
    width: 140,
    align: 'right',
    render: (value: number) => formatAmount(value),
  },
  {
    title: '已退金额（元）',
    dataIndex: 'refundedAmount',
    key: 'refundedAmount',
    width: 140,
    align: 'right',
    render: (value: number) => formatAmount(value),
  },
  {
    title: '可退金额（元）',
    dataIndex: 'availableRefundAmount',
    key: 'availableRefundAmount',
    width: 140,
    align: 'right',
    render: (value: number) => formatAmount(value),
  },
  {
    title: '本次退还金额（元）',
    dataIndex: 'currentRefundAmount',
    key: 'currentRefundAmount',
    width: 160,
    align: 'right',
    render: (value: number) => formatAmount(value),
  },
  {
    title: '退还状态',
    dataIndex: 'status',
    key: 'status',
    width: 120,
    render: (status: keyof typeof REFUND_STATUS_MAP) => (
      <Tag color={REFUND_STATUS_COLOR[status]}>
        {REFUND_STATUS_MAP[status]}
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