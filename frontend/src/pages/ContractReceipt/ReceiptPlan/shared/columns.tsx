import { Button, Space, Tag, Popconfirm } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ReceiptPlan, WorkflowStatus } from '../../../types';
import { STATUS_MAP } from './constants';

// 格式化金额
export const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// 获取表格列配置
export const getColumns = (
  navigate: (path: string) => void,
  removeReceiptPlan: (id: string) => Promise<void>,
  showMessage: (msg: string) => void
): ColumnsType<ReceiptPlan> => [
  {
    title: '计划编号',
    dataIndex: 'planNo',
    key: 'planNo',
    width: 140,
    render: (text: string, record: ReceiptPlan) => (
      <Button type="link" onClick={() => navigate(`/contract/receipt/plan/detail/${record.id}`)} style={{ padding: 0 }}>{text}</Button>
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
    title: '合同签订金额（元）',
    dataIndex: 'signAmount',
    key: 'signAmount',
    width: 150,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '变更后合同金额（元）',
    dataIndex: 'changedAmount',
    key: 'changedAmount',
    width: 160,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '计划收款金额合计（元）',
    dataIndex: 'totalPlanAmount',
    key: 'totalPlanAmount',
    width: 180,
    align: 'right',
    render: (text: number) => formatAmount(text),
  },
  {
    title: '期数',
    dataIndex: 'periodCount',
    key: 'periodCount',
    width: 80,
    align: 'center',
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
    render: (_: unknown, record: ReceiptPlan) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/contract/receipt/plan/detail/${record.id}`)}>详情</Button>
          {canEdit && <Button type="link" icon={<EditOutlined />} onClick={() => navigate(`/contract/receipt/plan/edit/${record.id}`)}>编辑</Button>}
          {canDelete && (
            <Popconfirm
              title="确认删除"
              description="删除后无法恢复"
              onConfirm={async () => {
                await removeReceiptPlan(record.id);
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
