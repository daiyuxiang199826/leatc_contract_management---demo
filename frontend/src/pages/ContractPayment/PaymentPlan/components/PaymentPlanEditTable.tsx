import { useMemo } from 'react';
import { Table, Button, Space, InputNumber, DatePicker, Input, Tag, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { PaymentPlanDetail } from '../../../types';
import { PAYMENT_STATUS_MAP } from '../shared/constants';

interface PaymentPlanEditTableProps {
  value: PaymentPlanDetail[];
  onChange: (value: PaymentPlanDetail[]) => void;
  readonly?: boolean;
}

export default function PaymentPlanEditTable({ value, onChange, readonly = false }: PaymentPlanEditTableProps) {
  // 计算合计
  const totalAmount = useMemo(() => {
    return value.reduce((sum, d) => sum + d.planAmount, 0);
  }, [value]);

  // 添加新期数
  const handleAdd = () => {
    const newPeriod = value.length + 1;
    const newDetail: PaymentPlanDetail = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      period: newPeriod,
      milestone: '',
      planAmount: 0,
      planDate: '',
      remark: '',
      paidAmount: 0,
      paymentStatus: 'pending',
    };
    onChange([...value, newDetail]);
  };

  // 删除期数
  const handleDelete = (id: string) => {
    const filtered = value.filter(d => d.id !== id);
    // 重新编号
    const renumbered = filtered.map((d, index) => ({ ...d, period: index + 1 }));
    onChange(renumbered);
  };

  // 更新字段
  const handleUpdate = (id: string, field: keyof PaymentPlanDetail, fieldValue: unknown) => {
    const updated = value.map(d => {
      if (d.id === id) {
        return { ...d, [field]: fieldValue };
      }
      return d;
    });
    onChange(updated);
  };

  const columns = [
    {
      title: '期数',
      dataIndex: 'period',
      key: 'period',
      width: 80,
      align: 'center' as const,
      render: (period: number) => `第${period}期`,
    },
    {
      title: '付款节点/里程碑',
      dataIndex: 'milestone',
      key: 'milestone',
      width: 150,
      render: (milestone: string, record: PaymentPlanDetail) => {
        if (readonly) return milestone || '-';
        return (
          <Input
            value={milestone}
            onChange={(e) => handleUpdate(record.id, 'milestone', e.target.value)}
            placeholder="如：签订合同后"
          />
        );
      },
    },
    {
      title: '计划付款金额（元）',
      dataIndex: 'planAmount',
      key: 'planAmount',
      width: 150,
      align: 'right' as const,
      render: (amount: number, record: PaymentPlanDetail) => {
        if (readonly) return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return (
          <InputNumber
            min={0}
            precision={2}
            value={amount}
            onChange={(v) => handleUpdate(record.id, 'planAmount', v || 0)}
            style={{ width: '100%' }}
          />
        );
      },
    },
    {
      title: '计划付款日期',
      dataIndex: 'planDate',
      key: 'planDate',
      width: 150,
      render: (date: string, record: PaymentPlanDetail) => {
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
      title: '付款说明',
      dataIndex: 'remark',
      key: 'remark',
      width: 200,
      render: (remark: string, record: PaymentPlanDetail) => {
        if (readonly) return remark || '-';
        return (
          <Input
            value={remark}
            onChange={(e) => handleUpdate(record.id, 'remark', e.target.value)}
            placeholder="请输入付款说明"
          />
        );
      },
    },
    {
      title: '已付金额（元）',
      dataIndex: 'paidAmount',
      key: 'paidAmount',
      width: 130,
      align: 'right' as const,
      render: (amount: number) => amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    },
    {
      title: '付款状态',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      width: 100,
      render: (status: string) => {
        const item = PAYMENT_STATUS_MAP[status as keyof typeof PAYMENT_STATUS_MAP];
        return item ? <Tag color={item.color}>{item.label}</Tag> : status;
      },
    },
  ];

  // 非只读模式添加操作列
  if (!readonly) {
    columns.push({
      title: '操作',
      key: 'action',
      width: 80,
      render: (_: unknown, record: PaymentPlanDetail) => {
        const canDelete = record.paymentStatus === 'pending' && record.paidAmount === 0;
        if (!canDelete) {
          return <span style={{ color: '#999' }}>不可删除</span>;
        }
        return (
          <Popconfirm
            title="确认删除该期数？"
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
              <Table.Summary.Cell index={2} align="right">
                <strong>{totalAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={3} />
              <Table.Summary.Cell index={4} />
              <Table.Summary.Cell index={5} />
              <Table.Summary.Cell index={6} />
              {!readonly && <Table.Summary.Cell index={7} />}
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
      {!readonly && (
        <Button type="dashed" icon={<PlusOutlined />} onClick={handleAdd} style={{ width: '100%', marginTop: 12 }}>
          添加期数
        </Button>
      )}
    </div>
  );
}
