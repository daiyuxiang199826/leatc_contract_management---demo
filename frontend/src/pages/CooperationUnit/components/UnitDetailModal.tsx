// 合作单位详情弹窗

import { Modal, Button, Descriptions, Card, Table, Tag, Divider } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { defaultModalWidth, descriptionsStyle } from '@/styles/listPage';
import { UNIT_TYPE_COLOR, UNIT_STATUS_COLOR } from '../shared/constants';
import type { CooperationUnit, BillingInfo, BankAccount } from '@/types';

interface UnitDetailModalProps {
  open: boolean;
  item: CooperationUnit | null;
  onCancel: () => void;
}

export default function UnitDetailModal({ open, item, onCancel }: UnitDetailModalProps) {
  if (!item) return null;

  // 开票信息列定义
  const billingColumns: ColumnsType<BillingInfo> = [
    {
      title: '开票公司名称',
      dataIndex: 'companyName',
      key: 'companyName',
      width: 150,
    },
    {
      title: '税号',
      dataIndex: 'taxNo',
      key: 'taxNo',
      width: 150,
    },
    {
      title: '开票地址',
      dataIndex: 'invoiceAddress',
      key: 'invoiceAddress',
      width: 150,
    },
    {
      title: '开票电话',
      dataIndex: 'invoicePhone',
      key: 'invoicePhone',
      width: 120,
    },
    {
      title: '开户银行',
      dataIndex: 'bankName',
      key: 'bankName',
      width: 120,
    },
    {
      title: '银行账号',
      dataIndex: 'bankAccount',
      key: 'bankAccount',
      width: 150,
    },
    {
      title: '是否默认',
      dataIndex: 'isDefault',
      key: 'isDefault',
      width: 80,
      render: (checked: boolean) => (
        <Tag color={checked ? 'success' : 'default'}>
          {checked ? '是' : '否'}
        </Tag>
      ),
    },
  ];

  // 收付款账号列定义
  const accountColumns: ColumnsType<BankAccount> = [
    {
      title: '账户名称',
      dataIndex: 'accountName',
      key: 'accountName',
      width: 150,
    },
    {
      title: '开户行',
      dataIndex: 'bankName',
      key: 'bankName',
      width: 150,
    },
    {
      title: '银行账号',
      dataIndex: 'bankAccount',
      key: 'bankAccount',
      width: 180,
    },
    {
      title: '账号类型',
      dataIndex: 'accountType',
      key: 'accountType',
      width: 120,
      render: (text: string) => (
        <Tag color={text === '收款账号' ? 'blue' : text === '付款账号' ? 'green' : 'orange'}>
          {text}
        </Tag>
      ),
    },
    {
      title: '是否默认',
      dataIndex: 'isDefault',
      key: 'isDefault',
      width: 80,
      render: (checked: boolean) => (
        <Tag color={checked ? 'success' : 'default'}>
          {checked ? '是' : '否'}
        </Tag>
      ),
    },
  ];

  return (
    <Modal
      open={open}
      title="单位详情"
      width={defaultModalWidth}
      destroyOnHidden
      onCancel={onCancel}
      footer={<Button onClick={onCancel}>关闭</Button>}
    >
      {/* 基本信息 */}
      <Divider titlePlacement="left" plain>基本信息</Divider>
      <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
        <Descriptions.Item label="单位编号">{item.unitNo}</Descriptions.Item>
        <Descriptions.Item label="单位名称">{item.unitName}</Descriptions.Item>
        <Descriptions.Item label="统一社会信用代码">{item.creditCode || '-'}</Descriptions.Item>
        <Descriptions.Item label="单位类型">
          <Tag color={UNIT_TYPE_COLOR[item.unitType] || 'default'}>{item.unitType}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="状态">
          <Tag color={UNIT_STATUS_COLOR[item.status] || 'default'}>
            {item.status === 'enabled' ? '启用' : '禁用'}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="所属行业">{item.industry || '-'}</Descriptions.Item>
        <Descriptions.Item label="联系人">{item.contactPerson || '-'}</Descriptions.Item>
        <Descriptions.Item label="联系电话">{item.contactPhone || '-'}</Descriptions.Item>
        <Descriptions.Item label="地址" span={2}>{item.address || '-'}</Descriptions.Item>
        <Descriptions.Item label="备注" span={2}>{item.remark || '暂无'}</Descriptions.Item>
        <Descriptions.Item label="创建人">{item.createdBy}</Descriptions.Item>
        <Descriptions.Item label="创建时间">{item.createdAt}</Descriptions.Item>
      </Descriptions>

      {/* 开票信息 */}
      <Divider titlePlacement="left" plain>开票信息</Divider>
      <Card size="small" variant="borderless">
        <Table
          columns={billingColumns}
          dataSource={item.billingInfos || []}
          rowKey="id"
          size="small"
          pagination={false}
          locale={{ emptyText: '暂无开票信息' }}
        />
      </Card>

      {/* 收付款账号 */}
      <Divider titlePlacement="left" plain>收付款账号</Divider>
      <Card size="small" variant="borderless">
        <Table
          columns={accountColumns}
          dataSource={item.bankAccounts || []}
          rowKey="id"
          size="small"
          pagination={false}
          locale={{ emptyText: '暂无收付款账号' }}
        />
      </Card>
    </Modal>
  );
}