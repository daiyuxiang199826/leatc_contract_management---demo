import { useMemo } from 'react';
import { Table, Button, Space, InputNumber, Input, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { PaymentPayee } from '../../../types';

interface PaymentPayeeTableProps {
  value: PaymentPayee[];
  onChange: (value: PaymentPayee[]) => void;
  readonly?: boolean;
}

export default function PaymentPayeeTable({ value, onChange, readonly = false }: PaymentPayeeTableProps) {
  // 计算合计
  const totalAmount = useMemo(() => {
    return value.reduce((sum, p) => sum + p.payAmount, 0);
  }, [value]);

  // 添加收款方
  const handleAdd = () => {
    const newPayee: PaymentPayee = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      payeeName: '',
      accountName: '',
      bankName: '',
      bankAccount: '',
      payAmount: 0,
      remark: '',
    };
    onChange([...value, newPayee]);
  };

  // 删除收款方
  const handleDelete = (id: string) => {
    onChange(value.filter(p => p.id !== id));
  };

  // 更新字段
  const handleUpdate = (id: string, field: keyof PaymentPayee, fieldValue: unknown) => {
    const updated = value.map(p => {
      if (p.id === id) {
        return { ...p, [field]: fieldValue };
      }
      return p;
    });
    onChange(updated);
  };

  const columns = [
    {
      title: '收款方名称',
      dataIndex: 'payeeName',
      key: 'payeeName',
      width: 180,
      render: (name: string, record: PaymentPayee) => {
        if (readonly) return name || '-';
        return (
          <Input
            value={name}
            onChange={(e) => handleUpdate(record.id, 'payeeName', e.target.value)}
            placeholder="请输入收款方名称"
          />
        );
      },
    },
    {
      title: '收款账户名称',
      dataIndex: 'accountName',
      key: 'accountName',
      width: 150,
      render: (name: string, record: PaymentPayee) => {
        if (readonly) return name || '-';
        return (
          <Input
            value={name}
            onChange={(e) => handleUpdate(record.id, 'accountName', e.target.value)}
            placeholder="请输入账户名称"
          />
        );
      },
    },
    {
      title: '开户银行',
      dataIndex: 'bankName',
      key: 'bankName',
      width: 150,
      render: (name: string, record: PaymentPayee) => {
        if (readonly) return name || '-';
        return (
          <Input
            value={name}
            onChange={(e) => handleUpdate(record.id, 'bankName', e.target.value)}
            placeholder="请输入开户银行"
          />
        );
      },
    },
    {
      title: '银行账号',
      dataIndex: 'bankAccount',
      key: 'bankAccount',
      width: 150,
      render: (account: string, record: PaymentPayee) => {
        if (readonly) return account || '-';
        return (
          <Input
            value={account}
            onChange={(e) => handleUpdate(record.id, 'bankAccount', e.target.value)}
            placeholder="请输入银行账号"
          />
        );
      },
    },
    {
      title: '本次支付金额（元）',
      dataIndex: 'payAmount',
      key: 'payAmount',
      width: 150,
      align: 'right' as const,
      render: (amount: number, record: PaymentPayee) => {
        if (readonly) return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return (
          <InputNumber
            min={0}
            precision={2}
            value={amount}
            onChange={(v) => handleUpdate(record.id, 'payAmount', v || 0)}
            style={{ width: '100%' }}
          />
        );
      },
    },
    {
      title: '收款方备注',
      dataIndex: 'remark',
      key: 'remark',
      width: 150,
      render: (remark: string, record: PaymentPayee) => {
        if (readonly) return remark || '-';
        return (
          <Input
            value={remark}
            onChange={(e) => handleUpdate(record.id, 'remark', e.target.value)}
            placeholder="请输入备注"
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
      render: (_: unknown, record: PaymentPayee) => (
        <Popconfirm
          title="确认删除该收款方？"
          onConfirm={() => handleDelete(record.id)}
          okText="确认"
          cancelText="取消"
        >
          <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
        </Popconfirm>
      ),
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
              <Table.Summary.Cell index={0} colSpan={4}>
                <strong>合计</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={4} align="right">
                <strong>{totalAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={5} />
              {!readonly && <Table.Summary.Cell index={6} />}
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
      {!readonly && (
        <Button type="dashed" icon={<PlusOutlined />} onClick={handleAdd} style={{ width: '100%', marginTop: 12 }}>
          添加收款方
        </Button>
      )}
    </div>
  );
}
