import { Button, Space, Tag, Popconfirm } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ContractReceipt, WorkflowStatus } from '../../../types';
import { STATUS_MAP } from './constants';

// 格式化金额
export const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// 获取表格列配置
export const getColumns = (
  navigate: (path: string) => void,
  showModal: (mode: 'edit', record: ContractReceipt) => void
): ColumnsType<ContractReceipt> => [
  {
    title: '收款编号',
    dataIndex: 'receiptNo',
    key: 'receiptNo',
    width: 140,
    render: (text: string, record: ContractReceipt) => (
      <Button type="link" onClick={() => navigate(`/contract/receipt/collection/detail/${record.id}`)} style={{ padding: 0 }}>{text}</Button>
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
    title: '关联开票申请编号',
    dataIndex: 'invoiceNo',
    key: 'invoiceNo',
    width: 160,
    render: (text: string) => text || '-',
  },
  {
    title: '实收金额（元）',
    dataIndex: 'receivedAmount',
    key: 'receivedAmount',
    width: 150,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '实收日期',
    dataIndex: 'receivedDate',
    key: 'receivedDate',
    width: 120,
  },
  {
    title: '收款方式',
    dataIndex: 'receiptMethod',
    key: 'receiptMethod',
    width: 100,
  },
  {
    title: '单据状态',
    dataIndex: 'status',
    key: 'status',
    width: 100,
    render: (text: WorkflowStatus) => {
      const item = STATUS_MAP[text];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
  },
  {
    title: '操作',
    key: 'action',
    width: 150,
    render: (_: unknown, record: ContractReceipt) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      return (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/contract/receipt/collection/detail/${record.id}`)}>详情</Button>
          {canEdit && <Button type="link" icon={<EditOutlined />} onClick={() => showModal('edit', record)}>编辑</Button>}
        </Space>
      );
    },
  },
];
