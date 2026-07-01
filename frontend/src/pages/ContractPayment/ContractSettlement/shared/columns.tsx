import { Button, Space, Tag, Popconfirm } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ContractSettlement, WorkflowStatus } from '../../../types';
import { STATUS_MAP, PRICE_TYPE_MAP } from './constants';

// 格式化金额
export const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// 获取表格列配置
export const getColumns = (
  navigate: (path: string) => void,
  removeSettlement: (id: string) => Promise<void>,
  showMessage: (msg: string) => void
): ColumnsType<ContractSettlement> => [
  {
    title: '结算编号',
    dataIndex: 'settlementNo',
    key: 'settlementNo',
    width: 140,
    render: (text: string, record: ContractSettlement) => (
      <Button type="link" onClick={() => navigate(`/contract/payment/settlement/detail/${record.id}`)} style={{ padding: 0 }}>{text}</Button>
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
    width: 100,
    render: (text: string) => {
      const item = PRICE_TYPE_MAP[text as keyof typeof PRICE_TYPE_MAP];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
  },
  {
    title: '累计已付款金额（元）',
    dataIndex: 'accumulatedPaidAmount',
    key: 'accumulatedPaidAmount',
    width: 160,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '结算金额（元）',
    dataIndex: 'settlementAmount',
    key: 'settlementAmount',
    width: 150,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '所属项目',
    dataIndex: 'projectName',
    key: 'projectName',
    width: 150,
    ellipsis: true,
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
    render: (_: unknown, record: ContractSettlement) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/contract/payment/settlement/detail/${record.id}`)}>详情</Button>
          {canEdit && <Button type="link" icon={<EditOutlined />} onClick={() => navigate(`/contract/payment/settlement/edit/${record.id}`)}>编辑</Button>}
          {canDelete && (
            <Popconfirm
              title="确认删除"
              description="删除后无法恢复"
              onConfirm={async () => {
                await removeSettlement(record.id);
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
