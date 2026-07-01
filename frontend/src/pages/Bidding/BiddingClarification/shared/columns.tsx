// 答疑补遗模块表格列配置

import { Button, Space, Tag, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { BiddingClarification } from '../../../../types';
import { STATUS_MAP } from './constants';

// 答疑补遗文件列表列配置
export function getClarificationColumns(onView: (item: BiddingClarification) => void, onEdit: (item: BiddingClarification) => void, onDelete: (id: string) => void): ColumnsType<BiddingClarification> {
  return [
    { title: '文件编号', dataIndex: 'documentNo', key: 'documentNo', width: 140, render: (text: string, record: BiddingClarification) => <a onClick={() => onView(record)}>{text}</a> },
    { title: '文件名称', dataIndex: 'documentName', key: 'documentName', width: 200, ellipsis: true },
    { title: '关联招标文件', dataIndex: 'biddingDocumentName', key: 'biddingDocumentName', width: 200, ellipsis: true },
    { title: '所属项目', dataIndex: 'projectName', key: 'projectName', width: 150, ellipsis: true },
    { title: '发布日期', dataIndex: 'publishDate', key: 'publishDate', width: 120 },
    { title: '单据状态', dataIndex: 'status', key: 'status', width: 90, render: (s: string) => { const item = STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '操作', key: 'action', width: 200, render: (_: unknown, record: BiddingClarification) => {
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
