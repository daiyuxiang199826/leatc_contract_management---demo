import { Tag, Progress } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { PerformanceProgress } from '@/types';
import { PERFORMANCE_STATUS_COLOR, PERFORMANCE_STATUS_MAP } from './constants';

/**
 * 获取履约进度列表列配置
 */
export const getColumns = (): ColumnsType<PerformanceProgress> => [
  {
    title: '合同编号',
    dataIndex: 'contractNo',
    key: 'contractNo',
    width: 140,
    render: (text: string) => <a>{text}</a>,
  },
  {
    title: '合同名称',
    dataIndex: 'contractName',
    key: 'contractName',
    width: 200,
    ellipsis: true,
  },
  {
    title: '合同类型',
    dataIndex: 'contractType',
    key: 'contractType',
    width: 100,
  },
  {
    title: '合同金额（元）',
    dataIndex: 'contractAmount',
    key: 'contractAmount',
    width: 140,
    align: 'right',
    render: (value: number) => value.toLocaleString('zh-CN', { minimumFractionDigits: 2 }),
  },
  {
    title: '合同开始日期',
    dataIndex: 'startDate',
    key: 'startDate',
    width: 120,
  },
  {
    title: '合同结束日期',
    dataIndex: 'endDate',
    key: 'endDate',
    width: 120,
  },
  {
    title: '履约进度',
    dataIndex: 'progress',
    key: 'progress',
    width: 120,
    render: (value: number) => (
      <Progress
        percent={value}
        size="small"
        status={value === 100 ? 'success' : 'active'}
        format={(percent) => `${percent}%`}
      />
    ),
  },
  {
    title: '里程碑完成情况',
    dataIndex: 'milestoneCompleted',
    key: 'milestoneCompleted',
    width: 120,
    render: (completed: number, record: PerformanceProgress) => `${completed}/${record.milestoneTotal}`,
  },
  {
    title: '履约状态',
    dataIndex: 'performanceStatus',
    key: 'performanceStatus',
    width: 90,
    render: (status: PerformanceProgress['performanceStatus']) => (
      <Tag color={PERFORMANCE_STATUS_COLOR[status]}>{PERFORMANCE_STATUS_MAP[status]}</Tag>
    ),
  },
  {
    title: '经办人',
    dataIndex: 'handler',
    key: 'handler',
    width: 80,
  },
  {
    title: '操作',
    key: 'action',
    width: 120,
    fixed: 'right',
    render: (_, record) => (
      <span>
        <a style={{ marginRight: 8 }}>详情</a>
        <a>更新进度</a>
      </span>
    ),
  },
];