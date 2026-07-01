import { Tag, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { PerformanceIssue } from '@/types';
import {
  ISSUE_TYPE_COLOR,
  ISSUE_SEVERITY_COLOR,
  ISSUE_STATUS_COLOR,
  ISSUE_STATUS_MAP,
} from './constants';

/**
 * 获取问题记录列表列配置
 * @param onDetail 详情回调
 * @param onEdit 编辑回调
 * @param onDelete 删除回调
 */
export const getColumns = (
  onDetail?: (record: PerformanceIssue) => void,
  onEdit?: (record: PerformanceIssue) => void,
  onDelete?: (record: PerformanceIssue) => void
): ColumnsType<PerformanceIssue> => [
  {
    title: '问题编号',
    dataIndex: 'issueNo',
    key: 'issueNo',
    width: 140,
    render: (text: string, record) => (
      <a onClick={() => onDetail?.(record)}>{text}</a>
    ),
  },
  {
    title: '关联合同',
    dataIndex: 'contractNo',
    key: 'contractNo',
    width: 140,
    render: (text: string, record) => (
      <span>{text} - {record.contractName}</span>
    ),
    ellipsis: true,
  },
  {
    title: '问题类型',
    dataIndex: 'issueType',
    key: 'issueType',
    width: 100,
    render: (type: PerformanceIssue['issueType']) => (
      <Tag color={ISSUE_TYPE_COLOR[type]}>{type}</Tag>
    ),
  },
  {
    title: '问题标题',
    dataIndex: 'issueTitle',
    key: 'issueTitle',
    width: 200,
    ellipsis: true,
  },
  {
    title: '发生日期',
    dataIndex: 'issueDate',
    key: 'issueDate',
    width: 110,
  },
  {
    title: '严重程度',
    dataIndex: 'severity',
    key: 'severity',
    width: 90,
    render: (severity: PerformanceIssue['severity']) => (
      <Tag color={ISSUE_SEVERITY_COLOR[severity]}>{severity}</Tag>
    ),
  },
  {
    title: '责任方',
    dataIndex: 'responsibility',
    key: 'responsibility',
    width: 90,
  },
  {
    title: '预计影响金额（元）',
    dataIndex: 'estimatedImpact',
    key: 'estimatedImpact',
    width: 140,
    align: 'right',
    render: (value: number) => value ? value.toLocaleString('zh-CN', { minimumFractionDigits: 2 }) : '-',
  },
  {
    title: '处理人',
    dataIndex: 'handler',
    key: 'handler',
    width: 80,
    render: (text: string) => text || '-',
  },
  {
    title: '处理截止日期',
    dataIndex: 'deadline',
    key: 'deadline',
    width: 110,
    render: (text: string) => text || '-',
  },
  {
    title: '问题状态',
    dataIndex: 'status',
    key: 'status',
    width: 90,
    render: (status: PerformanceIssue['status']) => (
      <Tag color={ISSUE_STATUS_COLOR[status]}>{ISSUE_STATUS_MAP[status]}</Tag>
    ),
  },
  {
    title: '操作',
    key: 'action',
    width: 150,
    fixed: 'right',
    render: (_, record) => {
      const canEdit = record.status !== 'resolved' && record.status !== 'escalated';
      const canDelete = record.status === 'pending';
      return (
        <Space>
          <a onClick={() => onDetail?.(record)}>详情</a>
          {canEdit && <a onClick={() => onEdit?.(record)}>编辑</a>}
          {canDelete && <a onClick={() => onDelete?.(record)}>删除</a>}
        </Space>
      );
    },
  },
];