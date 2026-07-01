import { Button, Space, Tag, Popconfirm } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ContractChange, ContractChangeStatus } from '../../../types';
import { PRICE_TYPE_MAP, STATUS_MAP } from './constants';

// 格式化金额
export const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// 渲染变更金额（正数绿色，负数红色）
export const renderChangeAmount = (amount: number) => {
  const color = amount >= 0 ? '#52c41a' : '#ff4d4f';
  const prefix = amount >= 0 ? '+' : '';
  return <span style={{ color, fontWeight: 500 }}>{prefix}{formatAmount(amount)}</span>;
};

// 获取表格列配置
export const getColumns = (
  navigate: (path: string) => void,
  removeContractChange: (id: string) => Promise<void>,
  showMessage: (msg: string) => void
): ColumnsType<ContractChange> => [
  {
    title: '变更编号',
    dataIndex: 'changeNo',
    key: 'changeNo',
    width: 140,
    render: (text: string, record: ContractChange) => (
      <Button type="link" onClick={() => navigate(`/contract/change/detail/${record.id}`)} style={{ padding: 0 }}>{text}</Button>
    ),
  },
  {
    title: '合同编号',
    dataIndex: 'contractNo',
    key: 'contractNo',
    width: 140,
    render: (text: string) => (
      <Button type="link" onClick={() => navigate(`/contract/approval/detail/${text}`)} style={{ padding: 0 }}>{text}</Button>
    ),
  },
  {
    title: '合同名称',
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
    render: (text: string) => {
      const item = PRICE_TYPE_MAP[text];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
  },
  {
    title: '变更前合同金额',
    dataIndex: 'beforeAmount',
    key: 'beforeAmount',
    width: 140,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '本次变更金额',
    dataIndex: 'changeAmount',
    key: 'changeAmount',
    width: 140,
    align: 'right',
    render: renderChangeAmount,
  },
  {
    title: '变更后合同金额',
    dataIndex: 'afterAmount',
    key: 'afterAmount',
    width: 140,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '单据状态',
    dataIndex: 'status',
    key: 'status',
    width: 100,
    render: (text: ContractChangeStatus) => {
      const item = STATUS_MAP[text];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
  },
  {
    title: '变更原因摘要',
    dataIndex: 'changeReason',
    key: 'changeReason',
    width: 200,
    ellipsis: true,
  },
  {
    title: '操作',
    key: 'action',
    width: 180,
    render: (_: unknown, record: ContractChange) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/contract/change/detail/${record.id}`)}>详情</Button>
          {canEdit && <Button type="link" icon={<EditOutlined />} onClick={() => navigate(`/contract/change/edit/${record.id}`)}>编辑</Button>}
          {canDelete && (
            <Popconfirm
              title="确认删除"
              description="删除后无法恢复"
              onConfirm={async () => {
                await removeContractChange(record.id);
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