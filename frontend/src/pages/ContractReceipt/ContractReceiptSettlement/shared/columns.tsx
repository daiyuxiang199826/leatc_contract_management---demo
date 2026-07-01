import { Button, Space, Tag, Popconfirm } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ReceiptSettlement, ReceiptSettlementStatus, UncollectedHandlingType } from '@/types';
import { RECEIPT_SETTLEMENT_STATUS_MAP, UNCOLLECTED_HANDLING_MAP } from './constants';

// 格式化金额
export const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// 获取表格列配置
export const getColumns = (
  navigate: (path: string) => void,
  removeSettlement: (id: string) => Promise<void>,
  showMessage: (msg: string) => void
): ColumnsType<ReceiptSettlement> => [
  {
    title: '结算编号',
    dataIndex: 'settlementNo',
    key: 'settlementNo',
    width: 140,
    render: (text: string, record: ReceiptSettlement) => (
      <Button type="link" onClick={() => navigate(`/contract/receipt/settlement/detail/${record.id}`)} style={{ padding: 0 }}>{text}</Button>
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
    title: '合同总金额（元）',
    dataIndex: 'changedAmount',
    key: 'changedAmount',
    width: 150,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '已收款金额（元）',
    dataIndex: 'receivedAmount',
    key: 'receivedAmount',
    width: 150,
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
    title: '未收款处理',
    dataIndex: 'uncollectedHandling',
    key: 'uncollectedHandling',
    width: 120,
    render: (text: UncollectedHandlingType) => {
      const item = UNCOLLECTED_HANDLING_MAP[text];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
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
    render: (text: ReceiptSettlementStatus) => {
      const item = RECEIPT_SETTLEMENT_STATUS_MAP[text];
      return item ? <Tag color={item.color}>{item.label}</Tag> : text;
    },
  },
  {
    title: '操作',
    key: 'action',
    width: 180,
    render: (_: unknown, record: ReceiptSettlement) => {
      const canEdit = record.status === 'draft';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <Button type="link" onClick={() => navigate(`/contract/receipt/settlement/detail/${record.id}`)}>详情</Button>
          {canEdit && <Button type="link" onClick={() => navigate(`/contract/receipt/settlement/edit/${record.id}`)}>编辑</Button>}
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
              <Button type="link" danger>删除</Button>
            </Popconfirm>
          )}
        </Space>
      );
    },
  },
];