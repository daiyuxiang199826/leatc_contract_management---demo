// 项目管理列表列定义

import { Button, Space, Tag } from 'antd';
import { Link } from 'react-router-dom';
import type { ColumnsType } from 'antd/es/table';
import type { Project } from '@/types';
import { PROJECT_STATUS_COLOR, PROJECT_STATUS_LABEL } from './constants';

interface ColumnOptions {
  onView: (project: Project) => void;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}

// 获取项目结构完整路径
function getStructureFullPath(project: Project): string {
  return project.structureName || '无';
}

export function getColumns(options: ColumnOptions): ColumnsType<Project> {
  return [
    {
      title: '项目编号',
      dataIndex: 'projectNo',
      key: 'projectNo',
      width: 140,
      render: (text: string, record: Project) => (
        <Link to="#" onClick={() => options.onView(record)}>{text}</Link>
      ),
    },
    {
      title: '项目名称',
      dataIndex: 'projectName',
      key: 'projectName',
      width: 200,
      ellipsis: true,
    },
    {
      title: '项目业主',
      dataIndex: 'projectOwnerName',
      key: 'projectOwnerName',
      width: 180,
      ellipsis: true,
    },
    {
      title: '所属项目结构',
      key: 'structureName',
      width: 200,
      ellipsis: true,
      render: (_, record: Project) => getStructureFullPath(record),
    },
    {
      title: '项目状态',
      dataIndex: 'projectStatus',
      key: 'projectStatus',
      width: 100,
      render: (text: string) => (
        <Tag color={PROJECT_STATUS_COLOR[text] || 'default'}>
          {PROJECT_STATUS_LABEL[text] || text}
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
      width: 180,
      fixed: 'right',
      render: (_, record: Project) => (
        <Space size={0}>
          <Button type="link" onClick={() => options.onView(record)}>详情</Button>
          <Button type="link" onClick={() => options.onEdit(record)}>编辑</Button>
          <Button type="link" onClick={() => options.onDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];
}