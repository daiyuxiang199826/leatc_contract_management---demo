/**
 * 所属项目选择弹窗
 * 用于在合同信息填写页选择关联项目
 */
import React, { useState, useMemo } from 'react';
import { Modal, Table, Input, Space, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// Mock 项目数据
const mockProjects = [
  { id: '1', projectNo: 'XM202601001', projectName: '办公楼建设项目', projectType: '建设工程', manager: '张三', department: '工程部' },
  { id: '2', projectNo: 'XM202601002', projectName: '设备采购项目', projectType: '采购项目', manager: '李四', department: '采购部' },
  { id: '3', projectNo: 'XM202601003', projectName: '信息化建设项目', projectType: '信息化项目', manager: '王五', department: '信息部' },
  { id: '4', projectNo: 'XM202601004', projectName: '园区改造项目', projectType: '建设工程', manager: '赵六', department: '工程部' },
  { id: '5', projectNo: 'XM202601005', projectName: '年度服务外包项目', projectType: '服务项目', manager: '钱七', department: '行政部' },
];

interface Project {
  id: string;
  projectNo: string;
  projectName: string;
  projectType: string;
  manager: string;
  department: string;
}

interface SelectProjectModalProps {
  open: boolean;
  onCancel: () => void;
  onOk: (project: Project) => void;
}

export default function SelectProjectModal({ open, onCancel, onOk }: SelectProjectModalProps) {
  const [search, setSearch] = useState('');

  // 筛选项目列表
  const filteredProjects = useMemo(() => {
    if (!search) return mockProjects;
    const keyword = search.toLowerCase();
    return mockProjects.filter(
      p => p.projectNo.toLowerCase().includes(keyword) ||
           p.projectName.toLowerCase().includes(keyword)
    );
  }, [search]);

  // 表格列配置
  const columns: ColumnsType<Project> = [
    { title: '项目编号', dataIndex: 'projectNo', key: 'projectNo', width: 140 },
    { title: '项目名称', dataIndex: 'projectName', key: 'projectName', width: 200 },
    { title: '项目类型', dataIndex: 'projectType', key: 'projectType', width: 100 },
    { title: '负责人', dataIndex: 'manager', key: 'manager', width: 80 },
    { title: '所属部门', dataIndex: 'department', key: 'department', width: 100 },
    {
      title: '操作',
      key: 'action',
      width: 80,
      render: (_: unknown, record: Project) => (
        <Button type="link" size="small" onClick={() => onOk(record)}>选择</Button>
      ),
    },
  ];

  return (
    <Modal
      title="选择所属项目"
      open={open}
      onCancel={onCancel}
      footer={null}
      width={800}
      destroyOnHidden
    >
      <div style={{ marginBottom: 16 }}>
        <Input
          placeholder="搜索项目编号或名称"
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
          style={{ width: 300 }}
        />
      </div>
      <Table
        dataSource={filteredProjects}
        rowKey="id"
        columns={columns}
        pagination={false}
        size="small"
        scroll={{ y: 300 }}
      />
    </Modal>
  );
}

export type { Project };
