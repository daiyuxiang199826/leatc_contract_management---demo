// 开票信息编辑表格

import { Button, Input, Checkbox, Table } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { BillingInfo } from '@/types';

interface BillingInfoTableProps {
  value?: BillingInfo[];
  onChange?: (value: BillingInfo[]) => void;
  disabled?: boolean;
}

export default function BillingInfoTable({ value = [], onChange, disabled }: BillingInfoTableProps) {
  // 添加新行
  const handleAdd = () => {
    const newItem: BillingInfo = {
      id: `temp-${Date.now()}`,
      companyName: '',
      taxNo: '',
      invoiceAddress: '',
      invoicePhone: '',
      bankName: '',
      bankAccount: '',
      isDefault: false,
    };
    onChange?.([...value, newItem]);
  };

  // 删除行
  const handleDelete = (id: string) => {
    onChange?.(value.filter(item => item.id !== id));
  };

  // 更新行数据
  const handleChange = (id: string, field: keyof BillingInfo, fieldValue: string | boolean) => {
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
  const columns: ColumnsType<BillingInfo> = [
    {
      title: '开票公司名称',
      dataIndex: 'companyName',
      key: 'companyName',
      width: 150,
      render: (text: string, record: BillingInfo) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'companyName', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '税号',
      dataIndex: 'taxNo',
      key: 'taxNo',
      width: 150,
      render: (text: string, record: BillingInfo) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'taxNo', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '开票地址',
      dataIndex: 'invoiceAddress',
      key: 'invoiceAddress',
      width: 130,
      render: (text: string, record: BillingInfo) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'invoiceAddress', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '开票电话',
      dataIndex: 'invoicePhone',
      key: 'invoicePhone',
      width: 100,
      render: (text: string, record: BillingInfo) => (
        disabled ? text : (
          <Input
            value={text}
            onChange={(e) => handleChange(record.id, 'invoicePhone', e.target.value)}
            placeholder="请输入"
            size="small"
          />
        )
      ),
    },
    {
      title: '开户银行',
      dataIndex: 'bankName',
      key: 'bankName',
      width: 120,
      render: (text: string, record: BillingInfo) => (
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
      width: 150,
      render: (text: string, record: BillingInfo) => (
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
      title: '是否默认',
      dataIndex: 'isDefault',
      key: 'isDefault',
      width: 60,
      render: (checked: boolean, record: BillingInfo) => (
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
      render: (_, record: BillingInfo) => (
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
        scroll={{ x: 880 }}
      />
      {!disabled && (
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          onClick={handleAdd}
          style={{ marginTop: 8, width: '100%' }}
        >
          添加开票信息
        </Button>
      )}
    </div>
  );
}