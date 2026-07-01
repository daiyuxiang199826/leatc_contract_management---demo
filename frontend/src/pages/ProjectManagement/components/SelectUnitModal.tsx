// 选择单位弹窗

import { useState, useEffect } from 'react';
import { Modal, Table, Input, Space, Tag, Empty, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { defaultModalWidth } from '@/styles/listPage';
import { useProjectStore } from '@/stores/projectStore';
import type { CooperationUnit } from '@/types';

interface SelectUnitModalProps {
  open: boolean;
  onSelect: (unit: CooperationUnit) => void;
  onCancel: () => void;
}

export default function SelectUnitModal({ open, onSelect, onCancel }: SelectUnitModalProps) {
  const { units, unitsLoading, fetchUnits } = useProjectStore();
  // 弹窗关闭时关键字自动清空（通过 key 属性实现）
  const [keyword, setKeyword] = useState('');

  // 加载合作单位列表
  useEffect(() => {
    if (open) {
      fetchUnits();
    }
  }, [open, fetchUnits]);

  // 关键字搜索过滤
  const filteredUnits = units.filter(unit => {
    if (!keyword) return true;
    const lowerKeyword = keyword.toLowerCase();
    return (
      unit.unitName.toLowerCase().includes(lowerKeyword) ||
      unit.unitNo.toLowerCase().includes(lowerKeyword)
    );
  });

  // 列定义
  const columns: ColumnsType<CooperationUnit> = [
    {
      title: '单位编号',
      dataIndex: 'unitNo',
      key: 'unitNo',
      width: 120,
    },
    {
      title: '单位名称',
      dataIndex: 'unitName',
      key: 'unitName',
      width: 200,
      ellipsis: true,
    },
    {
      title: '单位类型',
      dataIndex: 'unitType',
      key: 'unitType',
      width: 100,
      render: (text: string) => {
        const colorMap: Record<string, string> = {
          '供应商': 'blue',
          '客户': 'green',
          '内部单位': 'orange',
          '其他': 'default',
        };
        return <Tag color={colorMap[text] || 'default'}>{text}</Tag>;
      },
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
      title: '操作',
      key: 'action',
      width: 80,
      render: (_, record) => (
        <Button type="link" onClick={() => onSelect(record)}>选择</Button>
      ),
    },
  ];

  return (
    <Modal
      open={open}
      title="选择项目业主"
      width={defaultModalWidth}
      destroyOnHidden
      onCancel={onCancel}
      footer={null}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Input
          placeholder="搜索单位编号或名称"
          prefix={<SearchOutlined />}
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          allowClear
        />
        <Table
          columns={columns}
          dataSource={filteredUnits}
          rowKey="id"
          size="small"
          loading={unitsLoading}
          pagination={false}
          scroll={{ y: 300 }}
          locale={{
            emptyText: keyword ? (
              <Empty description="未找到符合条件的单位" />
            ) : (
              <Empty description="暂无单位数据" />
            ),
          }}
        />
      </Space>
    </Modal>
  );
}