import { Card, Table, Tag } from 'antd';
import type { PaymentPlan } from '../../../types';
import { STATUS_MAP, PAYMENT_STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface PaymentPlanDetailProps {
  data: PaymentPlan;
}

export default function PaymentPlanDetail({ data }: PaymentPlanDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
  const cardBodyStyle = { padding: 0 };

  return (
    <>
      {/* 基本信息 */}
      <Card
        title={<span className="section-title">基本信息</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: cardBodyStyle }}
      >
        <div className="detail-grid" style={detailGridStyle}>
          <div className="label">计划编号</div>
          <div className="value">{data.planNo}</div>
          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">关联合同编号</div>
          <div className="value">{data.contractNo}</div>
          <div className="label">关联合同名称</div>
          <div className="value">{data.contractName}</div>
          <div className="label">所属项目</div>
          <div className="value">{data.projectName || '-'}</div>

          <div className="label">期数</div>
          <div className="value">{data.periodCount} 期</div>
          <div className="label">合同签订金额</div>
          <div className="value">{formatAmount(data.signAmount)}</div>
          <div className="label">变更后合同金额</div>
          <div className="value">{formatAmount(data.changedAmount)}</div>

          <div className="label">计划付款金额合计</div>
          <div className="value" style={{ fontWeight: 600, color: '#1677ff' }}>{formatAmount(data.totalPlanAmount)}</div>
          <div className="label"></div>
          <div className="value"></div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label full">备注</div>
          <div className="value full">{data.remark || '-'}</div>
        </div>
      </Card>

      {/* 付款计划明细 */}
      <Card title={<span className="section-title">付款计划明细</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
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
              title: '付款节点/里程碑',
              dataIndex: 'milestone',
              key: 'milestone',
              width: 150,
              render: (milestone: string) => milestone || '-',
            },
            {
              title: '计划付款金额（元）',
              dataIndex: 'planAmount',
              key: 'planAmount',
              width: 150,
              align: 'right',
              render: (amount: number) => formatAmount(amount),
            },
            {
              title: '计划付款日期',
              dataIndex: 'planDate',
              key: 'planDate',
              width: 120,
            },
            {
              title: '付款说明',
              dataIndex: 'remark',
              key: 'remark',
              ellipsis: true,
              render: (remark: string) => remark || '-',
            },
            {
              title: '已付金额（元）',
              dataIndex: 'paidAmount',
              key: 'paidAmount',
              width: 130,
              align: 'right',
              render: (amount: number) => formatAmount(amount),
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
                <Table.Summary.Cell index={1} />
                <Table.Summary.Cell index={2} align="right">
                  <strong>{formatAmount(data.totalPlanAmount)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={3} />
                <Table.Summary.Cell index={4} />
                <Table.Summary.Cell index={5} align="right">
                  <strong>{formatAmount(data.details.reduce((sum, d) => sum + d.paidAmount, 0))}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={6} />
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Card>
    </>
  );
}
