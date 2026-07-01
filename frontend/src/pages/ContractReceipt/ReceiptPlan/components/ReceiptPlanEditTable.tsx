import { useMemo } from 'react';
import { Table, Button, Space, InputNumber, DatePicker, Input, Tag, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { ReceiptPlanDetail } from '../../../types';
import { RECEIPT_STATUS_MAP } from '../shared/constants';

interface ReceiptPlanEditTableProps {
  value: ReceiptPlanDetail[];
  onChange: (value: ReceiptPlanDetail[]) => void;
  readonly?: boolean;
}

export default function ReceiptPlanEditTable({ value, onChange, readonly = false }: ReceiptPlanEditTableProps) {
  // 计算合计
  const totalAmount = useMemo(() => {
    return value.reduce((sum, d) => sum + d.planAmount, 0);
  }, [value]);

  // 添加新期数
  const handleAdd = () => {
    const newPeriod = value.length + 1;
    const newDetail: ReceiptPlanDetail = {
      id: Math.random().toString(36).substr(2, 9),
      period: newPeriod,
      planAmount: 0,
      planDate: '',
      remark: '',
      receivedAmount: 0,
      receiptStatus: 'pending',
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
  const handleUpdate = (id: string, field: keyof ReceiptPlanDetail, fieldValue: unknown) => {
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
      title: '计划收款金额（元）',
      dataIndex: 'planAmount',
      key: 'planAmount',
      width: 150,
      align: 'right' as const,
      render: (amount: number, record: ReceiptPlanDetail) => {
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
      title: '计划收款日期',
      dataIndex: 'planDate',
      key: 'planDate',
      width: 150,
      render: (date: string, record: ReceiptPlanDetail) => {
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
      title: '收款说明',
      dataIndex: 'remark',
      key: 'remark',
      width: 200,
      render: (remark: string, record: ReceiptPlanDetail) => {
        if (readonly) return remark || '-';
        return (
          <Input
            value={remark}
            onChange={(e) => handleUpdate(record.id, 'remark', e.target.value)}
            placeholder="请输入收款说明"
          />
        );
      },
    },
    {
      title: '实收金额（元）',
      dataIndex: 'receivedAmount',
      key: 'receivedAmount',
      width: 130,
      align: 'right' as const,
      render: (amount: number) => amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    },
    {
      title: '收款状态',
      dataIndex: 'receiptStatus',
      key: 'receiptStatus',
      width: 100,
      render: (status: string) => {
        const item = RECEIPT_STATUS_MAP[status as keyof typeof RECEIPT_STATUS_MAP];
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
      render: (_: unknown, record: ReceiptPlanDetail) => {
        const canDelete = record.receiptStatus === 'pending' && record.receivedAmount === 0;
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
              <Table.Summary.Cell index={1} align="right">
                <strong>{totalAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={2} />
              <Table.Summary.Cell index={3} />
              <Table.Summary.Cell index={4} />
              <Table.Summary.Cell index={5} />
              {!readonly && <Table.Summary.Cell index={6} />}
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
