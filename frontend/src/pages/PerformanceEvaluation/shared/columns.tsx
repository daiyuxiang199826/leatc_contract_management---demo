import { Tag, Space, Rate } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { PerformanceEvaluation } from '@/types';
import { STATUS_MAP, EVALUATION_RESULT_COLOR } from './constants';

/**
 * 获取评价列表列配置
 * @param onDetail 详情回调
 * @param onEdit 编辑回调
 * @param onDelete 删除回调
 */
export const getColumns = (
  onDetail?: (record: PerformanceEvaluation) => void,
  onEdit?: (record: PerformanceEvaluation) => void,
  onDelete?: (record: PerformanceEvaluation) => void
): ColumnsType<PerformanceEvaluation> => [
  {
    title: '评价编号',
    dataIndex: 'evaluationNo',
    key: 'evaluationNo',
    width: 140,
    render: (text: string, record) => (
      <a onClick={() => onDetail?.(record)}>{text}</a>
    ),
  },
  {
    title: '合同编号',
    dataIndex: 'contractNo',
    key: 'contractNo',
    width: 140,
  },
  {
    title: '合同名称',
    dataIndex: 'contractName',
    key: 'contractName',
    width: 200,
    ellipsis: true,
  },
  {
    title: '被评价单位',
    dataIndex: 'evaluatedUnit',
    key: 'evaluatedUnit',
    width: 150,
  },
  {
    title: '评价时间',
    dataIndex: 'evaluationDate',
    key: 'evaluationDate',
    width: 110,
  },
  {
    title: '综合评分',
    dataIndex: 'overallScore',
    key: 'overallScore',
    width: 120,
    render: (score: number) => (
      <Rate disabled value={score} allowHalf />
    ),
  },
  {
    title: '评价结果',
    dataIndex: 'evaluationResult',
    key: 'evaluationResult',
    width: 90,
    render: (result: PerformanceEvaluation['evaluationResult']) => (
      <Tag color={EVALUATION_RESULT_COLOR[result]}>{result}</Tag>
    ),
  },
  {
    title: '评价人',
    dataIndex: 'evaluator',
    key: 'evaluator',
    width: 80,
  },
  {
    title: '单据状态',
    dataIndex: 'status',
    key: 'status',
    width: 90,
    render: (status: PerformanceEvaluation['status']) => {
      const item = STATUS_MAP[status];
      return item ? <Tag color={item.color}>{item.label}</Tag> : status;
    },
  },
  {
    title: '操作',
    key: 'action',
    width: 150,
    fixed: 'right',
    render: (_, record) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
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