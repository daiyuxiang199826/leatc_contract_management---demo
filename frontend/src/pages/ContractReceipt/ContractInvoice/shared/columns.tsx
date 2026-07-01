import { Button, Space, Tag, Popconfirm } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ContractInvoice, WorkflowStatus, PriceType } from '../../../types';
import { STATUS_MAP, PRICE_TYPE_MAP } from './constants';

// 格式化金额
export const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// 获取表格列配置
export const getColumns = (
  navigate: (path: string) => void,
  removeInvoice: (id: string) => Promise<void>,
  showMessage: (msg: string) => void
): ColumnsType<ContractInvoice> => [
  {
    title: '开票申请编号',
    dataIndex: 'invoiceNo',
    key: 'invoiceNo',
    width: 140,
    render: (text: string, record: ContractInvoice) => (
      <Button type="link" onClick={() => navigate(`/contract/receipt/invoice/detail/${record.id}`)} style={{ padding: 0 }}>{text}</Button>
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
    title: '价格类型',
    dataIndex: 'priceType',
    key: 'priceType',
    width: 80,
    render: (text: PriceType) => {
      const item = PRICE_TYPE_MAP[text];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
  },
  {
    title: '开票申请金额（元）',
    dataIndex: 'invoiceAmount',
    key: 'invoiceAmount',
    width: 160,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '开票公司名称',
    dataIndex: 'companyName',
    key: 'companyName',
    width: 200,
    ellipsis: true,
  },
  {
    title: '开票申请日期',
    dataIndex: 'invoiceDate',
    key: 'invoiceDate',
    width: 120,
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
    width: 180,
    render: (_: unknown, record: ContractInvoice) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/contract/receipt/invoice/detail/${record.id}`)}>详情</Button>
          {canEdit && <Button type="link" icon={<EditOutlined />} onClick={() => navigate(`/contract/receipt/invoice/edit/${record.id}`)}>编辑</Button>}
          {canDelete && (
            <Popconfirm
              title="确认删除"
              description="删除后无法恢复"
              onConfirm={async () => {
                await removeInvoice(record.id);
                showMessage('删除成功');
              }}
              okText="确认"
              cancelText="取消"
            >
              <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
            </Popconfirm>
          )}
        </Space>
      );
    },
  },
];
