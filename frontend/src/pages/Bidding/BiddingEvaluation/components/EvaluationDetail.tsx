import { Card, Table, Tag } from 'antd';
import type { BiddingEvaluation } from '../../../types';
import { STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface EvaluationDetailProps {
  data: BiddingEvaluation;
}

export default function EvaluationDetail({ data }: EvaluationDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
  const cardBodyStyle = { padding: 0 };

  // 获取中标候选单位（排名第一且未废标）
  const winner = data.results?.find(item => item.rank === 1 && !item.isRejected);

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
          <div className="label">评标编号</div>
          <div className="value">{data.evaluationNo || '-'}</div>
          <div className="label">所属招标项目</div>
          <div className="value">{data.biddingDocumentName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">评标日期</div>
          <div className="value">{data.evaluationDate || '-'}</div>
          <div className="label">中标候选单位</div>
          <div className="value">{winner?.unitName || '-'}</div>
          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>

          <div className="label full">评标委员会</div>
          <div className="value full">{data.committee || '暂无'}</div>
        </div>
      </Card>

      {/* 评标结果明细 */}
      <Card title={<span className="section-title">评标结果明细</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
          columns={[
            { title: '序号', width: 60, render: (_, __, i) => i + 1 },
            { title: '排名', dataIndex: 'rank', width: 80 },
            { title: '投标单位', dataIndex: 'unitName', width: 180 },
            {
              title: '投标报价(元)',
              dataIndex: 'bidAmount',
              width: 130,
              align: 'right',
              render: (v: number) => v ? formatAmount(v) : '-',
            },
            { title: '评分', dataIndex: 'score', width: 80, render: (v: number) => v || '-' },
            {
              title: '是否废标',
              dataIndex: 'isRejected',
              width: 80,
              render: (v: boolean) => v ? <Tag color="red">废标</Tag> : <Tag color="green">有效</Tag>,
            },
            { title: '废标原因', dataIndex: 'rejectReason', ellipsis: true },
          ]}
          dataSource={data.results || []}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />
      </Card>
    </>
  );
}