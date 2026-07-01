// 中标通知模块表格列配置

import { Button, Space, Tag, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { AwardNotice } from '../../../../types';
import { STATUS_MAP } from './constants';

// 中标通知列表列配置
export function getBiddingAwardNoticeColumns(onView: (item: AwardNotice) => void, onEdit: (item: AwardNotice) => void, onDelete: (id: string) => void): ColumnsType<AwardNotice> {
  return [
    { title: '中标通知编号', dataIndex: 'noticeNo', key: 'noticeNo', width: 140, render: (text: string, record: AwardNotice) => <a onClick={() => onView(record)}>{text}</a> },
    { title: '所属招标项目', dataIndex: 'biddingDocumentName', key: 'biddingDocumentName', width: 200, ellipsis: true },
    { title: '中标单位', dataIndex: 'winnerName', key: 'winnerName', width: 180, ellipsis: true },
    { title: '中标金额(元)', dataIndex: 'awardAmount', key: 'awardAmount', width: 140, render: (v: number) => v?.toLocaleString() },
    { title: '发出日期', dataIndex: 'issueDate', key: 'issueDate', width: 120 },
    { title: '单据状态', dataIndex: 'status', key: 'status', width: 90, render: (s: string) => { const item = STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '操作', key: 'action', width: 200, render: (_: unknown, record: AwardNotice) => {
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
