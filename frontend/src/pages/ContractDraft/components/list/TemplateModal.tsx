/**
 * 合同范本选择弹窗组件
 */

import { useState } from 'react';
import { Modal, Card, Space, Button, Input, Table } from 'antd';
import { UploadOutlined, EyeOutlined, DownloadOutlined } from '@ant-design/icons';
import type { ContractTemplate } from '../../../../types';

interface TemplateModalProps {
  open: boolean;
  templates: ContractTemplate[];
  onCancel: () => void;
  onSelect: (templateId: string | null) => void;
  onPreview: (template: ContractTemplate) => void;
  onDownload: (template: ContractTemplate) => void;
}

export function TemplateModal({
  open,
  templates,
  onCancel,
  onSelect,
  onPreview,
  onDownload,
}: TemplateModalProps) {
  const [templateSearch, setTemplateSearch] = useState('');

  // 筛选范本列表
  const filteredTemplates = templates.filter(
    (t) =>
      !templateSearch ||
      t.name.toLowerCase().includes(templateSearch.toLowerCase()) ||
      t.contractType.toLowerCase().includes(templateSearch.toLowerCase())
  );

  // 范本表格列配置
  const templateColumns = [
    {
      title: '范本名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: '合同类型',
      dataIndex: 'contractType',
      key: 'contractType',
      width: 120,
    },
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
      width: 80,
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 120,
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: unknown, record: ContractTemplate) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => onPreview(record)}
          >
            预览
          </Button>
          <Button
            type="link"
            size="small"
            icon={<DownloadOutlined />}
            onClick={() => onDownload(record)}
          >
            下载
          </Button>
          <Button type="primary" size="small" onClick={() => onSelect(record.id)}>
            选择
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Modal
      title="选择合同范本"
      open={open}
      onCancel={onCancel}
      footer={null}
      width={900}
      destroyOnHidden
    >
      {/* 快捷操作区 */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space size="large">
          <Button type="primary" onClick={() => onSelect('blank')}>
            不使用范本（空白文档）
          </Button>
          <Button icon={<UploadOutlined />} onClick={() => onSelect('import')}>
            导入本地文件
          </Button>
        </Space>
      </Card>

      {/* 范本列表 */}
      <div style={{ marginBottom: 8 }}>
        <Input.Search
          placeholder="搜索范本名称或合同类型"
          value={templateSearch}
          onChange={(e) => setTemplateSearch(e.target.value)}
          style={{ width: 300 }}
        />
      </div>
      <Table
        dataSource={filteredTemplates}
        rowKey="id"
        pagination={false}
        size="small"
        columns={templateColumns}
        scroll={{ y: 300 }}
      />
    </Modal>
  );
}
