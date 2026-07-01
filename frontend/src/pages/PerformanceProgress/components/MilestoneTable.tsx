import { useMemo } from 'react';
import { Table, Button, InputNumber, DatePicker, Input, Tag, Popconfirm, Space } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Milestone } from '@/types';
import { MILESTONE_STATUS_COLOR, MILESTONE_STATUS_MAP } from '../shared/constants';

interface MilestoneTableProps {
  value: Milestone[];
  onChange: (value: Milestone[]) => void;
  readonly?: boolean;
}

export default function MilestoneTable({ value, onChange, readonly = false }: MilestoneTableProps) {
  // 计算权重合计
  const totalWeight = useMemo(() => {
    return value.reduce((sum, m) => sum + m.weight, 0);
  }, [value]);

  // 计算已完成权重合计
  const completedWeight = useMemo(() => {
    return value.filter(m => m.status === 'completed').reduce((sum, m) => sum + m.weight, 0);
  }, [value]);

  // 添加新里程碑
  const handleAdd = () => {
    const newSequence = value.length + 1;
    const newMilestone: Milestone = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      sequence: newSequence,
      name: '',
      planDate: '',
      weight: 0,
      status: 'pending',
    };
    onChange([...value, newMilestone]);
  };

  // 删除里程碑
  const handleDelete = (id: string) => {
    const filtered = value.filter(m => m.id !== id);
    // 重新编号
    const renumbered = filtered.map((m, index) => ({ ...m, sequence: index + 1 }));
    onChange(renumbered);
  };

  // 更新字段
  const handleUpdate = (id: string, field: keyof Milestone, fieldValue: unknown) => {
    const updated = value.map(m => {
      if (m.id === id) {
        const newMilestone = { ...m, [field]: fieldValue };
        // 如果填写了实际完成日期，自动更新状态为已完成
        if (field === 'actualDate' && fieldValue) {
          newMilestone.status = 'completed';
        }
        return newMilestone;
      }
      return m;
    });
    onChange(updated);
  };

  const columns = [
    {
      title: '节点序号',
      dataIndex: 'sequence',
      key: 'sequence',
      width: 80,
      align: 'center' as const,
      render: (sequence: number) => sequence,
    },
    {
      title: '节点名称',
      dataIndex: 'name',
      key: 'name',
      width: 150,
      render: (name: string, record: Milestone) => {
        if (readonly) return name || '-';
        return (
          <Input
            value={name}
            onChange={(e) => handleUpdate(record.id, 'name', e.target.value)}
            placeholder="如：首付款支付"
          />
        );
      },
    },
    {
      title: '计划完成日期',
      dataIndex: 'planDate',
      key: 'planDate',
      width: 130,
      render: (date: string, record: Milestone) => {
        if (readonly) return date || '-';
        return (
          <DatePicker
            value={date ? dayjs(date) : null}
            onChange={(d) => handleUpdate(record.id, 'planDate', d ? d.format('YYYY-MM-DD') : '')}
            style={{ width: '100%' }}
          />
        );
      },
    },
    {
      title: '实际完成日期',
      dataIndex: 'actualDate',
      key: 'actualDate',
      width: 130,
      render: (date: string, record: Milestone) => {
        if (readonly) return date || '-';
        // 已完成的里程碑可以填写实际日期
        return (
          <DatePicker
            value={date ? dayjs(date) : null}
            onChange={(d) => handleUpdate(record.id, 'actualDate', d ? d.format('YYYY-MM-DD') : '')}
            style={{ width: '100%' }}
            placeholder="填写后自动完成"
          />
        );
      },
    },
    {
      title: '节点权重（%）',
      dataIndex: 'weight',
      key: 'weight',
      width: 120,
      align: 'right' as const,
      render: (weight: number, record: Milestone) => {
        if (readonly) return `${weight}%`;
        return (
          <InputNumber
            min={0}
            max={100}
            precision={0}
            value={weight}
            onChange={(v) => handleUpdate(record.id, 'weight', v || 0)}
            style={{ width: '100%' }}
          />
        );
      },
    },
    {
      title: '节点状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: Milestone['status']) => (
        <Tag color={MILESTONE_STATUS_COLOR[status]}>{MILESTONE_STATUS_MAP[status]}</Tag>
      ),
    },
    {
      title: '完成说明',
      dataIndex: 'completionRemark',
      key: 'completionRemark',
      width: 200,
      render: (remark: string, record: Milestone) => {
        if (readonly) return remark || '-';
        return (
          <Input
            value={remark}
            onChange={(e) => handleUpdate(record.id, 'completionRemark', e.target.value)}
            placeholder="请输入完成说明"
          />
        );
      },
    },
  ];

  // 非只读模式添加操作列
  if (!readonly) {
    columns.push({
      title: '操作',
      key: 'action',
      width: 80,
      render: (_: unknown, record: Milestone) => {
        // 已完成的里程碑不可删除
        if (record.status === 'completed') {
          return <span style={{ color: '#999' }}>不可删除</span>;
        }
        return (
          <Popconfirm
            title="确认删除该里程碑？"
            onConfirm={() => handleDelete(record.id)}
            okText="确认"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        );
      },
    });
  }

  // 权重校验提示
  const weightWarning = totalWeight !== 100 && value.length > 0;

  return (
    <div>
      <Table
        columns={columns}
        dataSource={value}
        rowKey="id"
        pagination={false}
        size="small"
        bordered
        summary={() => (
          <Table.Summary fixed>
            <Table.Summary.Row>
              <Table.Summary.Cell index={0} align="center">
                <strong>合计</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={1} />
              <Table.Summary.Cell index={2} />
              <Table.Summary.Cell index={3} />
              <Table.Summary.Cell index={4} align="right">
                <Space>
                  <strong>{totalWeight}%</strong>
                  {weightWarning && <Tag color="warning">权重之和应为100%</Tag>}
                </Space>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={5}>
                <span>已完成权重：{completedWeight}%</span>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={6} />
              {!readonly && <Table.Summary.Cell index={7} />}
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
      {!readonly && (
        <Button type="dashed" icon={<PlusOutlined />} onClick={handleAdd} style={{ width: '100%', marginTop: 12 }}>
          添加里程碑
        </Button>
      )}
    </div>
  );
}