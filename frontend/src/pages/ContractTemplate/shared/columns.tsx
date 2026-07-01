import { Tag, Button, Space, Popconfirm } from 'antd';
import { EyeFilled, EyeOutlined, EditOutlined, CopyOutlined, StopOutlined, CheckCircleOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ContractTemplate } from '../../../types';
import { CONTRACT_TYPE_COLOR } from './constants';

interface GetColumnsParams {
  onView: (record: ContractTemplate) => void;
  onPreview: (record: ContractTemplate) => void;
  onEdit: (record: ContractTemplate) => void;
  onCopy: (id: string) => void;
  onToggleStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
}

export const getColumns = ({ onView, onPreview, onEdit, onCopy, onToggleStatus, onDelete }: GetColumnsParams): ColumnsType<ContractTemplate> => [
  {
    title: '范本编号',
    dataIndex: 'templateNo',
    key: 'templateNo',
    width: 150,
    render: (text: string, record: ContractTemplate) => (
      <a onClick={() => onView(record)}>{text}</a>
    ),
  },
  {
    title: '范本名称',
    dataIndex: 'name',
    key: 'name',
    width: 180,
    ellipsis: true,
  },
  {
    title: '合同类型',
    dataIndex: 'contractType',
    key: 'contractType',
    width: 100,
    render: (text: string) => (
      <Tag color={CONTRACT_TYPE_COLOR[text] || 'default'}>{text}</Tag>
    ),
  },
  {
    title: '适用范围说明',
    dataIndex: 'scopeDescription',
    key: 'scopeDescription',
    width: 200,
    ellipsis: true,
    render: (text: string) => text || '-',
  },
  {
    title: '版本号',
    dataIndex: 'version',
    key: 'version',
    width: 80,
  },
  {
    title: '正文模式',
    dataIndex: 'contentMode',
    key: 'contentMode',
    width: 90,
    render: (mode: string) => (
      <Tag color={mode === 'file' ? 'blue' : 'green'}>
        {mode === 'file' ? '文件上传' : '在线编写'}
      </Tag>
    ),
  },
  {
    title: '更新时间',
    dataIndex: 'updatedAt',
    key: 'updatedAt',
    width: 160,
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 80,
    render: (s: string) => (
      <Tag color={s === 'enabled' ? 'success' : 'default'}>
        {s === 'enabled' ? '启用' : '停用'}
      </Tag>
    ),
  },
  {
    title: '操作',
    key: 'action',
    width: 280,
    render: (_: unknown, record: ContractTemplate) => (
      <Space>
        <Button type="link" size="small" icon={<EyeFilled />} onClick={() => onPreview(record)}>
          预览
        </Button>
        <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onView(record)}>
          详情
        </Button>
        <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(record)}>
          编辑
        </Button>
        <Button type="link" size="small" icon={<CopyOutlined />} onClick={() => onCopy(record.id)}>
          复制
        </Button>
        <Button
          type="link"
          size="small"
          icon={record.status === 'enabled' ? <StopOutlined /> : <CheckCircleOutlined />}
          onClick={() => onToggleStatus(record.id, record.status)}
        >
          {record.status === 'enabled' ? '停用' : '启用'}
        </Button>
        <Popconfirm
          title="确认删除"
          description="删除后无法恢复"
          onConfirm={() => onDelete(record.id)}
          okText="确认"
          cancelText="取消"
        >
          <Button type="link" size="small" danger icon={<DeleteOutlined />}>
            删除
          </Button>
        </Popconfirm>
      </Space>
    ),
  },
];
