import { Descriptions, Card, Tag } from 'antd';
import type { ContractReceipt } from '../../../types';
import { STATUS_MAP } from '../shared/constants';

interface ContractReceiptDetailProps {
  data: ContractReceipt;
}

export default function ContractReceiptDetail({ data }: ContractReceiptDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];

  return (
    <div style={{ padding: 24 }}>
      {/* 基本信息 */}
      <Card title="收款信息" style={{ marginBottom: 16 }}>
        <Descriptions column={2} bordered size="small">
          <Descriptions.Item label="收款编号">{data.receiptNo}</Descriptions.Item>
          <Descriptions.Item label="单据状态">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="关联合同编号">{data.contractNo}</Descriptions.Item>
          <Descriptions.Item label="关联合同名称">{data.contractName}</Descriptions.Item>
          <Descriptions.Item label="关联开票申请编号">{data.invoiceNo || '-'}</Descriptions.Item>
          <Descriptions.Item label="关联收款计划">
            {data.planPeriod ? `第${data.planPeriod}期` : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="实收金额（元）">
            <span style={{ fontWeight: 500, color: '#1890ff' }}>{formatAmount(data.receivedAmount)}</span>
          </Descriptions.Item>
          <Descriptions.Item label="实收日期">{data.receivedDate}</Descriptions.Item>
          <Descriptions.Item label="收款方式">{data.receiptMethod}</Descriptions.Item>
          <Descriptions.Item label="收款账号">{data.receiptAccount || '-'}</Descriptions.Item>
          <Descriptions.Item label="付款方">{data.payer || '-'}</Descriptions.Item>
          <Descriptions.Item label="收款备注">{data.remark || '-'}</Descriptions.Item>
          <Descriptions.Item label="创建人">{data.createdBy}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{data.createdAt}</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
}
