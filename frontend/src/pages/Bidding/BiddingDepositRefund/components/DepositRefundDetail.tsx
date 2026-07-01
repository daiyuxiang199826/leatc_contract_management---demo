import { Card, Table, Tag } from 'antd';
import type { DepositRefund, RefundRecord } from '../../../types';
import { REFUND_STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface DepositRefundDetailProps {
  data: DepositRefund;
}

export default function DepositRefundDetail({ data }: DepositRefundDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const refundStatusInfo = REFUND_STATUS_MAP[data.refundStatus];
  const cardBodyStyle = { padding: 0 };

  // 退还明细表格列配置
  const refundColumns = [
    { title: '序号', width: 60, render: (_: unknown, __: unknown, i: number) => i + 1 },
    { title: '退还金额(元)', dataIndex: 'amount', width: 120, render: (v: number) => v?.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
    { title: '退还日期', dataIndex: 'date', width: 120 },
    { title: '退还方式', dataIndex: 'method', width: 100 },
    { title: '收款账户', dataIndex: 'account', width: 200, ellipsis: true },
    { title: '备注', dataIndex: 'remark', ellipsis: true },
  ];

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
          <div className="label">退还编号</div>
          <div className="value">{data.refundNo || '-'}</div>
          <div className="label">所属招标项目</div>
          <div className="value">{data.biddingDocumentName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">投标单位</div>
          <div className="value">{data.unitName || '-'}</div>
          <div className="label">递交金额(元)</div>
          <div className="value">{data.submittedAmount ? formatAmount(data.submittedAmount) : '-'}</div>
          <div className="label">已退金额(元)</div>
          <div className="value">{data.refundedAmount ? formatAmount(data.refundedAmount) : '-'}</div>

          <div className="label">可退金额(元)</div>
          <div className="value">{data.refundableAmount ? formatAmount(data.refundableAmount) : '-'}</div>
          <div className="label">退还状态</div>
          <div className="value">
            <Tag color={refundStatusInfo?.color}>{refundStatusInfo?.label || data.refundStatus}</Tag>
          </div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">创建人</div>
          <div className="value">{data.createdBy || '-'}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>
        </div>
      </Card>

      {/* 退还明细 */}
      <Card title={<span className="section-title">退还明细</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
          columns={refundColumns}
          dataSource={data.refunds || []}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />
      </Card>
    </>
  );
}