import { Card, Table, Tag } from 'antd';
import type { ContractPayment } from '../../../types';
import { STATUS_MAP, PAYMENT_STATUS_MAP, PRICE_TYPE_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface ContractPaymentDetailProps {
  data: ContractPayment;
}

export default function ContractPaymentDetail({ data }: ContractPaymentDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
  const paymentStatusInfo = PAYMENT_STATUS_MAP[data.paymentStatus];
  const priceTypeInfo = PRICE_TYPE_MAP[data.priceType];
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
          <div className="label">付款申请编号</div>
          <div className="value">{data.paymentNo}</div>
          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>
          <div className="label">付款状态</div>
          <div className="value">
            <Tag color={paymentStatusInfo?.color}>{paymentStatusInfo?.label || data.paymentStatus}</Tag>
          </div>

          <div className="label">关联合同编号</div>
          <div className="value">{data.contractNo}</div>
          <div className="label">关联合同名称</div>
          <div className="value">{data.contractName}</div>
          <div className="label">所属项目</div>
          <div className="value">{data.projectName || '-'}</div>

          <div className="label">价格类型</div>
          <div className="value">
            <Tag color={priceTypeInfo?.color}>{priceTypeInfo?.label || data.priceType}</Tag>
          </div>
          <div className="label">合同签订金额（元）</div>
          <div className="value">{formatAmount(data.signAmount)}</div>
          <div className="label">变更后合同金额（元）</div>
          <div className="value">{formatAmount(data.changedAmount)}</div>

          <div className="label">本期累计已支付（元）</div>
          <div className="value">{formatAmount(data.accumulatedPaid)}</div>
          <div className="label">申请日期</div>
          <div className="value">{data.applicationDate}</div>
          <div className="label">本期支付合计（元）</div>
          <div className="value" style={{ fontWeight: 500, color: '#1890ff' }}>{formatAmount(data.totalPayAmount)}</div>

          <div className="label">关联付款计划期数</div>
          <div className="value">
            {data.planPeriods?.length ? data.planPeriods.map(p => `第${p}期`).join('、') : '-'}
          </div>
          <div className="label">付款用途说明</div>
          <div className="value">{data.purposeDescription}</div>
          <div className="label">备注</div>
          <div className="value">{data.remark || '-'}</div>

          <div className="label">创建人</div>
          <div className="value">{data.createdBy}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt}</div>
          <div className="label"></div>
          <div className="value"></div>
        </div>
      </Card>

      {/* 收款方明细 */}
      <Card title={<span className="section-title">收款方明细</span>} size="small">
        <Table
          className="detail-table"
          columns={[
            {
              title: '收款方名称',
              dataIndex: 'payeeName',
              key: 'payeeName',
              width: 180,
            },
            {
              title: '收款账户名称',
              dataIndex: 'accountName',
              key: 'accountName',
              width: 150,
            },
            {
              title: '开户银行',
              dataIndex: 'bankName',
              key: 'bankName',
              width: 150,
            },
            {
              title: '银行账号',
              dataIndex: 'bankAccount',
              key: 'bankAccount',
              width: 150,
            },
            {
              title: '本次支付金额（元）',
              dataIndex: 'payAmount',
              key: 'payAmount',
              width: 150,
              align: 'right',
              render: (amount: number) => formatAmount(amount),
            },
            {
              title: '收款方备注',
              dataIndex: 'remark',
              key: 'remark',
              ellipsis: true,
              render: (remark: string) => remark || '-',
            },
          ]}
          dataSource={data.payees}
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
                  <strong>{formatAmount(data.totalPayAmount)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={5} />
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Card>
    </>
  );
}
