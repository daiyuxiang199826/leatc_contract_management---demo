// 招标文件模块表格列配置

import { Button, Space, Tag, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { BiddingDocument } from '../../../../types';
import { STATUS_MAP, BIDDING_STATUS_MAP } from './constants';

// 招标文件列表列配置
export function getDocumentColumns(onView: (item: BiddingDocument) => void, onEdit: (item: BiddingDocument) => void, onDelete: (id: string) => void): ColumnsType<BiddingDocument> {
  return [
    { title: '招标文件编号', dataIndex: 'documentNo', key: 'documentNo', width: 140, render: (text: string, record: BiddingDocument) => <a onClick={() => onView(record)}>{text}</a> },
    { title: '招标文件名称', dataIndex: 'documentName', key: 'documentName', width: 200, ellipsis: true },
    { title: '所属项目', dataIndex: 'projectName', key: 'projectName', width: 150, ellipsis: true },
    { title: '招标方式', dataIndex: 'biddingMethod', key: 'biddingMethod', width: 100 },
    { title: '采购类型', dataIndex: 'procurementType', key: 'procurementType', width: 80 },
    { title: '有无保证金', dataIndex: 'hasDeposit', key: 'hasDeposit', width: 100, render: (v: boolean) => v ? <Tag color="blue">有</Tag> : <Tag>无</Tag> },
    { title: '招标状态', dataIndex: 'biddingStatus', key: 'biddingStatus', width: 90, render: (s: string) => { const item = BIDDING_STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 150 },
    { title: '单据状态', dataIndex: 'status', key: 'status', width: 90, render: (s: string) => { const item = STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '操作', key: 'action', width: 200, render: (_: unknown, record: BiddingDocument) => {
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
