import { Descriptions, Card, Table, Tag } from 'antd';
import type { ReceiptPlan } from '../../../types';
import { STATUS_MAP, RECEIPT_STATUS_MAP } from '../shared/constants';

interface ReceiptPlanDetailProps {
  data: ReceiptPlan;
}

export default function ReceiptPlanDetail({ data }: ReceiptPlanDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];

  return (
    <div style={{ padding: 24 }}>
      {/* 基本信息 */}
      <Card title="基本信息" style={{ marginBottom: 16 }}>
        <Descriptions column={2} bordered size="small">
          <Descriptions.Item label="计划编号">{data.planNo}</Descriptions.Item>
          <Descriptions.Item label="单据状态">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="关联合同编号">{data.contractNo}</Descriptions.Item>
          <Descriptions.Item label="关联合同名称">{data.contractName}</Descriptions.Item>
          <Descriptions.Item label="所属项目">{data.projectName || '-'}</Descriptions.Item>
          <Descriptions.Item label="期数">{data.periodCount} 期</Descriptions.Item>
          <Descriptions.Item label="合同签订金额（元）">{formatAmount(data.signAmount)}</Descriptions.Item>
          <Descriptions.Item label="变更后合同金额（元）">{formatAmount(data.changedAmount)}</Descriptions.Item>
          <Descriptions.Item label="计划收款金额合计（元）" span={2}>
            <span style={{ fontWeight: 500, color: '#1890ff' }}>{formatAmount(data.totalPlanAmount)}</span>
          </Descriptions.Item>
          <Descriptions.Item label="备注" span={2}>{data.remark || '-'}</Descriptions.Item>
          <Descriptions.Item label="创建人">{data.createdBy}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{data.createdAt}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 收款计划明细 */}
      <Card title="收款计划明细">
        <Table
          columns={[
            {
              title: '期数',
              dataIndex: 'period',
              key: 'period',
              width: 80,
              align: 'center',
              render: (period: number) => `第${period}期`,
            },
            {
              title: '计划收款金额（元）',
              dataIndex: 'planAmount',
              key: 'planAmount',
              width: 150,
              align: 'right',
              render: (amount: number) => formatAmount(amount),
            },
            {
              title: '计划收款日期',
              dataIndex: 'planDate',
              key: 'planDate',
              width: 120,
            },
            {
              title: '收款说明',
              dataIndex: 'remark',
              key: 'remark',
              ellipsis: true,
              render: (remark: string) => remark || '-',
            },
            {
              title: '实收金额（元）',
              dataIndex: 'receivedAmount',
              key: 'receivedAmount',
              width: 130,
              align: 'right',
              render: (amount: number) => formatAmount(amount),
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
          ]}
          dataSource={data.details}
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
                  <strong>{formatAmount(data.totalPlanAmount)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2} />
                <Table.Summary.Cell index={3} />
                <Table.Summary.Cell index={4} align="right">
                  <strong>{formatAmount(data.details.reduce((sum, d) => sum + d.receivedAmount, 0))}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={5} />
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Card>
    </div>
  );
}
