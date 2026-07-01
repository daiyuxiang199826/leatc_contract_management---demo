import { Descriptions, Card, Table, Tag, Tabs } from 'antd';
import type { ContractInvoice } from '../../../types';
import { STATUS_MAP, PRICE_TYPE_MAP } from '../shared/constants';

interface ContractInvoiceDetailProps {
  data: ContractInvoice;
}

export default function ContractInvoiceDetail({ data }: ContractInvoiceDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
  const priceTypeInfo = PRICE_TYPE_MAP[data.priceType];

  return (
    <div style={{ padding: 24 }}>
      <Tabs
        defaultActiveKey="info"
        items={[
          {
            key: 'info',
            label: '开票信息',
            children: (
              <>
                {/* 基本信息 */}
                <Card title="基本信息" style={{ marginBottom: 16 }}>
                  <Descriptions column={2} bordered size="small">
                    <Descriptions.Item label="开票申请编号">{data.invoiceNo}</Descriptions.Item>
                    <Descriptions.Item label="单据状态">
                      <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="关联合同编号">{data.contractNo}</Descriptions.Item>
                    <Descriptions.Item label="关联合同名称">{data.contractName}</Descriptions.Item>
                    <Descriptions.Item label="所属项目">{data.projectName || '-'}</Descriptions.Item>
                    <Descriptions.Item label="价格类型">
                      <Tag color={priceTypeInfo?.color}>{priceTypeInfo?.label || data.priceType}</Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="合同签订金额（元）">{formatAmount(data.signAmount)}</Descriptions.Item>
                    <Descriptions.Item label="变更后合同金额（元）">{formatAmount(data.changedAmount)}</Descriptions.Item>
                    <Descriptions.Item label="本次可开票金额（元）">{formatAmount(data.availableAmount)}</Descriptions.Item>
                    <Descriptions.Item label="开票申请日期">{data.invoiceDate}</Descriptions.Item>
                    <Descriptions.Item label="开票类型">{data.invoiceType}</Descriptions.Item>
                    <Descriptions.Item label="开票申请金额（元）">
                      <span style={{ fontWeight: 500, color: '#1890ff' }}>{formatAmount(data.invoiceAmount)}</span>
                    </Descriptions.Item>
                    <Descriptions.Item label="税率">{data.taxRate ? `${data.taxRate}%` : '-'}</Descriptions.Item>
                    <Descriptions.Item label="税额（元）">{data.taxAmount ? formatAmount(data.taxAmount) : '-'}</Descriptions.Item>
                  </Descriptions>
                </Card>

                {/* 开票信息 */}
                <Card title="开票信息" style={{ marginBottom: 16 }}>
                  <Descriptions column={2} bordered size="small">
                    <Descriptions.Item label="开票公司名称">{data.companyName}</Descriptions.Item>
                    <Descriptions.Item label="纳税识别号">{data.taxNo || '-'}</Descriptions.Item>
                    <Descriptions.Item label="开票地址">{data.invoiceAddress || '-'}</Descriptions.Item>
                    <Descriptions.Item label="开票电话">{data.invoicePhone || '-'}</Descriptions.Item>
                    <Descriptions.Item label="开户行">{data.bankName || '-'}</Descriptions.Item>
                    <Descriptions.Item label="银行账号">{data.bankAccount || '-'}</Descriptions.Item>
                  </Descriptions>
                </Card>

                {/* 其他信息 */}
                <Card title="其他信息">
                  <Descriptions column={2} bordered size="small">
                    <Descriptions.Item label="备注" span={2}>{data.remark || '-'}</Descriptions.Item>
                    <Descriptions.Item label="创建人">{data.createdBy}</Descriptions.Item>
                    <Descriptions.Item label="创建时间">{data.createdAt}</Descriptions.Item>
                  </Descriptions>
                </Card>
              </>
            ),
          },
          {
            key: 'receipts',
            label: '收款记录',
            children: (
              <Card>
                <Table
                  columns={[
                    { title: '收款编号', dataIndex: 'receiptNo', key: 'receiptNo', width: 140 },
                    { title: '实收金额（元）', dataIndex: 'receivedAmount', key: 'receivedAmount', width: 150, align: 'right', render: (v: number) => formatAmount(v) },
                    { title: '实收日期', dataIndex: 'receivedDate', key: 'receivedDate', width: 120 },
                    { title: '收款方式', dataIndex: 'receiptMethod', key: 'receiptMethod', width: 100 },
                    { title: '收款说明', dataIndex: 'remark', key: 'remark', ellipsis: true, render: (v: string) => v || '-' },
                  ]}
                  dataSource={[]}
                  rowKey="id"
                  pagination={false}
                  size="small"
                  locale={{ emptyText: '暂无收款记录' }}
                />
              </Card>
            ),
          },
        ]}
      />
    </div>
  );
}
