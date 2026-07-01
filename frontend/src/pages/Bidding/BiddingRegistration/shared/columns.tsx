// 报名管理列表列配置

import { Button, Space, Tag, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { BiddingRegistration, RegistrationUnit } from '../../../../types';
import { STATUS_MAP } from './constants';

export function getRegistrationColumns(onView: (item: BiddingRegistration) => void, onEdit: (item: BiddingRegistration) => void, onDelete: (id: string) => void): ColumnsType<BiddingRegistration> {
  return [
    { title: '报名编号', dataIndex: 'registrationNo', key: 'registrationNo', width: 140, render: (text: string, record: BiddingRegistration) => <a onClick={() => onView(record)}>{text}</a> },
    { title: '所属招标项目', dataIndex: 'biddingDocumentName', key: 'biddingDocumentName', width: 200, ellipsis: true },
    { title: '报名单位数量', dataIndex: 'units', key: 'unitCount', width: 100, render: (u: RegistrationUnit[]) => u?.length || 0 },
    { title: '递交总额(元)', dataIndex: 'units', key: 'totalAmount', width: 140, render: (u: RegistrationUnit[]) => {
      const total = u?.reduce((sum, unit) => sum + (unit.paymentAmount || 0), 0) || 0;
      return total.toLocaleString();
    }},
    { title: '有无保证金', dataIndex: 'hasDeposit', key: 'hasDeposit', width: 100, render: (v: boolean) => v ? <Tag color="blue">有</Tag> : <Tag>无</Tag> },
    { title: '单据状态', dataIndex: 'status', key: 'status', width: 90, render: (s: string) => { const item = STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '操作', key: 'action', width: 200, render: (_: unknown, record: BiddingRegistration) => {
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
