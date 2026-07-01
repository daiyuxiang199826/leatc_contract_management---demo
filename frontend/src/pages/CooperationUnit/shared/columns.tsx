// 合作单位列表列定义

import { Button, Space, Tag } from 'antd';
import { Link } from 'react-router-dom';
import type { ColumnsType } from 'antd/es/table';
import type { CooperationUnit } from '@/types';
import { UNIT_TYPE_COLOR, UNIT_STATUS_COLOR } from './constants';

interface ColumnOptions {
  onView: (unit: CooperationUnit) => void;
  onEdit: (unit: CooperationUnit) => void;
  onDelete: (unit: CooperationUnit) => void;
  onToggleStatus: (unit: CooperationUnit) => void;
}

export function getColumns(options: ColumnOptions): ColumnsType<CooperationUnit> {
  return [
    {
      title: '单位编号',
      dataIndex: 'unitNo',
      key: 'unitNo',
      width: 140,
      render: (text: string, record: CooperationUnit) => (
        <Link to="#" onClick={() => options.onView(record)}>{text}</Link>
      ),
    },
    {
      title: '单位名称',
      dataIndex: 'unitName',
      key: 'unitName',
      width: 200,
      ellipsis: true,
    },
    {
      title: '统一社会信用代码',
      dataIndex: 'creditCode',
      key: 'creditCode',
      width: 180,
      ellipsis: true,
    },
    {
      title: '联系人',
      dataIndex: 'contactPerson',
      key: 'contactPerson',
      width: 100,
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      key: 'contactPhone',
      width: 120,
    },
    {
      title: '单位类型',
      dataIndex: 'unitType',
      key: 'unitType',
      width: 100,
      render: (text: string) => (
        <Tag color={UNIT_TYPE_COLOR[text] || 'default'}>{text}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (text: string) => (
        <Tag color={UNIT_STATUS_COLOR[text] || 'default'}>
          {text === 'enabled' ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (_, record: CooperationUnit) => (
        <Space size={0}>
          <Button type="link" onClick={() => options.onView(record)}>详情</Button>
          <Button type="link" onClick={() => options.onEdit(record)}>编辑</Button>
          <Button type="link" onClick={() => options.onDelete(record)}>删除</Button>
          <Button type="link" onClick={() => options.onToggleStatus(record)}>
            {record.status === 'enabled' ? '禁用' : '启用'}
          </Button>
        </Space>
      ),
    },
  ];
}