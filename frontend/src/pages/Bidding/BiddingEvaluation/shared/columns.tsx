// 评标结果模块表格列配置

import { Button, Space, Tag, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { BiddingEvaluation, EvaluationResult } from '../../../../types';
import { STATUS_MAP } from './constants';

// 评标结果列表列配置
export function getEvaluationColumns(onView: (item: BiddingEvaluation) => void, onEdit: (item: BiddingEvaluation) => void, onDelete: (id: string) => void): ColumnsType<BiddingEvaluation> {
  return [
    { title: '评标编号', dataIndex: 'evaluationNo', key: 'evaluationNo', width: 140, render: (text: string, record: BiddingEvaluation) => <a onClick={() => onView(record)}>{text}</a> },
    { title: '所属招标项目', dataIndex: 'biddingDocumentName', key: 'biddingDocumentName', width: 200, ellipsis: true },
    { title: '评标日期', dataIndex: 'evaluationDate', key: 'evaluationDate', width: 120 },
    { title: '中标候选单位', dataIndex: 'results', key: 'winner', width: 150, render: (r: EvaluationResult[]) => {
      const winner = r?.find(item => item.rank === 1 && !item.isRejected);
      return winner?.unitName || '-';
    }},
    { title: '单据状态', dataIndex: 'status', key: 'status', width: 90, render: (s: string) => { const item = STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '操作', key: 'action', width: 200, render: (_: unknown, record: BiddingEvaluation) => {
      const canEdit = record.status === 'draft' || record.status === 'rejected';
      const canDelete = record.status === 'draft';
      return (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => onView(record)}>详情</Button>
          {canEdit && <Button type="link" icon={<EditOutlined />} onClick={() => onEdit(record)}>编辑</Button>}
          {canDelete && <Popconfirm title="确认删除" description="删除后无法恢复" onConfirm={() => onDelete(record.id)} okText="确认" cancelText="取消"><Button type="link" danger icon={<DeleteOutlined />}>删除</Button></Popconfirm>}
        </Space>
      );
    }},
  ];
}
