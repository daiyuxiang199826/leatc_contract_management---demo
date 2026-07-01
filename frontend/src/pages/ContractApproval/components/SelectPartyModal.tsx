/**
 * 签约单位选择弹窗
 * 用于在合同信息填写页选择签约单位
 */
import React, { useState, useMemo } from 'react';
import { Modal, Table, Input, Space, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// Mock 签约单位数据
const mockParties = [
  { id: '1', unitCode: 'DW202601001', unitName: '北京科技有限公司', unitType: '企业', contactPerson: '张三', contactPhone: '13800138001' },
  { id: '2', unitCode: 'DW202601002', unitName: '上海建设集团有限公司', unitType: '企业', contactPerson: '李四', contactPhone: '13800138002' },
  { id: '3', unitCode: 'DW202601003', unitName: '广州设计研究院', unitType: '事业单位', contactPerson: '王五', contactPhone: '13800138003' },
  { id: '4', unitCode: 'DW202601004', unitName: '深圳咨询有限公司', unitType: '企业', contactPerson: '赵六', contactPhone: '13800138004' },
  { id: '5', unitCode: 'DW202601005', unitName: '杭州监理有限公司', unitType: '企业', contactPerson: '钱七', contactPhone: '13800138005' },
  { id: '6', unitCode: 'DW202601006', unitName: '成都市住房和城乡建设局', unitType: '政府机关', contactPerson: '孙八', contactPhone: '13800138006' },
];

interface Party {
  id: string;
  unitCode: string;
  unitName: string;
  unitType: string;
  contactPerson: string;
  contactPhone: string;
}

interface SelectPartyModalProps {
  open: boolean;
  onCancel: () => void;
  onOk: (party: Party) => void;
}

export default function SelectPartyModal({ open, onCancel, onOk }: SelectPartyModalProps) {
  const [search, setSearch] = useState('');

  // 筛选单位列表
  const filteredParties = useMemo(() => {
    if (!search) return mockParties;
    const keyword = search.toLowerCase();
    return mockParties.filter(
      p => p.unitCode.toLowerCase().includes(keyword) ||
           p.unitName.toLowerCase().includes(keyword)
    );
  }, [search]);

  // 表格列配置
  const columns: ColumnsType<Party> = [
    { title: '单位编码', dataIndex: 'unitCode', key: 'unitCode', width: 140 },
    { title: '单位名称', dataIndex: 'unitName', key: 'unitName', width: 200 },
    { title: '单位类型', dataIndex: 'unitType', key: 'unitType', width: 100 },
    { title: '联系人', dataIndex: 'contactPerson', key: 'contactPerson', width: 80 },
    { title: '联系电话', dataIndex: 'contactPhone', key: 'contactPhone', width: 120 },
    {
      title: '操作',
      key: 'action',
      width: 80,
      render: (_: unknown, record: Party) => (
        <Button type="link" size="small" onClick={() => onOk(record)}>选择</Button>
      ),
    },
  ];

  return (
    <Modal
      title="选择签约单位"
      open={open}
      onCancel={onCancel}
      footer={null}
      width={900}
      destroyOnHidden
    >
      <div style={{ marginBottom: 16 }}>
        <Input
          placeholder="搜索单位编码或名称"
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
          style={{ width: 300 }}
        />
      </div>
      <Table
        dataSource={filteredParties}
        rowKey="id"
        columns={columns}
        pagination={false}
        size="small"
        scroll={{ y: 300 }}
      />
    </Modal>
  );
}

export type { Party };
