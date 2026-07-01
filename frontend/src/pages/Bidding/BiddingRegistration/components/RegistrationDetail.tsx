import { Card, Table, Tag } from 'antd';
import type { BiddingRegistration } from '../../../types';
import { STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface RegistrationDetailProps {
  data: BiddingRegistration;
}

export default function RegistrationDetail({ data }: RegistrationDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
  const cardBodyStyle = { padding: 0 };

  // 计算报名单位数量和递交总额
  const unitCount = data.units?.length || 0;
  const totalAmount = data.units?.reduce((sum, unit) => sum + (unit.paymentAmount || 0), 0) || 0;

  // 报名单位明细表格列配置
  const unitColumns = [
    { title: '序号', width: 60, render: (_: unknown, __: unknown, i: number) => i + 1 },
    { title: '报名单位', dataIndex: 'unitName', width: 180, ellipsis: true },
    { title: '递交方式', dataIndex: 'submitMethod', width: 100 },
    { title: '递交日期', dataIndex: 'submitDate', width: 120 },
  ];

  // 根据是否有保证金动态添加列
  if (data.hasDeposit) {
    unitColumns.push(
      { title: '交纳形式', dataIndex: 'paymentForm', width: 100 },
      {
        title: '递交金额',
        dataIndex: 'paymentAmount',
        width: 120,
        align: 'right' as const,
        render: (v: number) => v ? formatAmount(v) : '-',
      },
    );
  }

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
          <div className="label">报名编号</div>
          <div className="value">{data.registrationNo || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">所属招标项目</div>
          <div className="value">{data.biddingDocumentName || '-'}</div>
          <div className="label">所属项目</div>
          <div className="value">{data.projectName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">有无投标保证金</div>
          <div className="value">{data.hasDeposit ? <Tag color="blue">有</Tag> : <Tag>无</Tag>}</div>
          <div className="label">报名单位数量</div>
          <div className="value">{unitCount}</div>
          <div className="label">递交总额(元)</div>
          <div className="value">{formatAmount(totalAmount)}</div>

          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>
          <div className="label">创建人</div>
          <div className="value">{data.createdBy || '-'}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt || '-'}</div>
        </div>
      </Card>

      {/* 报名单位明细 */}
      <Card title={<span className="section-title">报名单位明细</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
          columns={unitColumns}
          dataSource={data.units || []}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />
      </Card>
    </>
  );
}