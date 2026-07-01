// 收付款账号编辑表格

import { Button, Input, Select, Checkbox, Table } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { BankAccount } from '@/types';
import { ACCOUNT_TYPE_OPTIONS } from '../shared/constants';

interface AccountTableProps {
  value?: BankAccount[];
  onChange?: (value: BankAccount[]) => void;
  disabled?: boolean;
}

export default function AccountTable({ value = [], onChange, disabled }: AccountTableProps) {
  // 添加新行
  const handleAdd = () => {
    const newItem: BankAccount = {
      id: `temp-${Date.now()}`,
      accountName: '',
      bankName: '',
      bankAccount: '',
      accountType: '收款账号',
      isDefault: false,
    };
    onChange?.([...value, newItem]);
  };

  // 删除行
  const handleDelete = (id: string) => {
    onChange?.(value.filter(item => item.id !== id));
  };

  // 更新行数据
  const handleChange = (id: string, field: keyof BankAccount, fieldValue: string | boolean) => {
    onChange?.(value.map(item => {
      if (item.id === id) {
        // 如果设置为默认，清除其他默认标记
        if (field === 'isDefault' && fieldValue === true) {
          return { ...item, isDefault: true };
        }
        return { ...item, [field]: fieldValue };
      }
      // 如果当前行设置了默认，清除其他行的默认标记
      if (field === 'isDefault' && fieldValue === true) {
        return { ...item, isDefault: false };
      }
      return item;
    }));
  };

  // 列定义
  const columns: ColumnsType<BankAccount> = [
    {
      title: '账户名称',
      dataIndex: 'accountName',
      key: 'accountName',
      width: 150,
      render: (text: string, record: BankAccount) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'accountName', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '开户行',
      dataIndex: 'bankName',
      key: 'bankName',
      width: 150,
      render: (text: string, record: BankAccount) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'bankName', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '银行账号',
      dataIndex: 'bankAccount',
      key: 'bankAccount',
      width: 180,
      render: (text: string, record: BankAccount) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'bankAccount', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '账号类型',
      dataIndex: 'accountType',
      key: 'accountType',
      width: 110,
      render: (text: string, record: BankAccount) => (
        disabled ? text : (
          <Select
            value={text}
            onChange={(val) => handleChange(record.id, 'accountType', val)}
            options={ACCOUNT_TYPE_OPTIONS}
            size="small"
            style={{ width: '100%' }}
          />
        )
      ),
    },
    {
      title: '是否默认',
      dataIndex: 'isDefault',
      key: 'isDefault',
      width: 60,
      render: (checked: boolean, record: BankAccount) => (
        <Checkbox
          checked={checked}
          onChange={(e) => handleChange(record.id, 'isDefault', e.target.checked)}
          disabled={disabled}
        />
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 60,
      fixed: 'right',
      render: (_, record: BankAccount) => (
        disabled ? null : (
          <Button
            type="link"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
            danger
          />
        )
      ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={value}
        rowKey="id"
        size="small"
        pagination={false}
        scroll={{ x: 710 }}
      />
      {!disabled && (
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          onClick={handleAdd}
          style={{ marginTop: 8, width: '100%' }}
        >
          添加收付款账号
        </Button>
      )}
    </div>
  );
}