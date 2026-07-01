import { Card, Table, Tag } from 'antd';
import type { BiddingDocument, QualificationCondition, ContractTerm } from '../../../types';
import { STATUS_MAP, BIDDING_STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface DocumentDetailProps {
  data: BiddingDocument;
}

export default function DocumentDetail({ data }: DocumentDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
  const biddingStatusInfo = BIDDING_STATUS_MAP[data.biddingStatus];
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
          <div className="label">招标文件编号</div>
          <div className="value">{data.documentNo || '-'}</div>
          <div className="label">招标文件名称</div>
          <div className="value">{data.documentName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">所属项目</div>
          <div className="value">{data.projectName || '-'}</div>
          <div className="label">招标方式</div>
          <div className="value">{data.biddingMethod || '-'}</div>
          <div className="label">采购类型</div>
          <div className="value">{data.procurementType || '-'}</div>

          <div className="label">有无投标保证金</div>
          <div className="value">{data.hasDeposit ? <Tag color="blue">有</Tag> : <Tag>无</Tag>}</div>
          <div className="label">投标保证金金额</div>
          <div className="value">{data.depositAmount ? formatAmount(data.depositAmount) : '-'}</div>
          <div className="label">保证金缴纳截止日</div>
          <div className="value">{data.depositDeadline || '-'}</div>

          <div className="label">开标日期</div>
          <div className="value">{data.openDate || '-'}</div>
          <div className="label">投标截止日期</div>
          <div className="value">{data.deadline || '-'}</div>

          <div className="label">招标预算金额</div>
          <div className="value">{data.budgetAmount ? formatAmount(data.budgetAmount) : '-'}</div>
          <div className="label">招标状态</div>
          <div className="value">
            <Tag color={biddingStatusInfo?.color}>{biddingStatusInfo?.label || data.biddingStatus}</Tag>
          </div>
          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>

          <div className="label full">招标摘要说明</div>
          <div className="value full">{data.summary || '-'}</div>
        </div>
      </Card>

      {/* 投标人资格条件 */}
      <Card title={<span className="section-title">投标人资格条件</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
          columns={[
            { title: '序号', width: 60, render: (_, __, i) => i + 1 },
            { title: '条件类型', dataIndex: 'type', width: 120 },
            { title: '条件描述', dataIndex: 'description', ellipsis: true },
          ]}
          dataSource={data.qualifications || []}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />
      </Card>

      {/* 合同条款明细 */}
      <Card title={<span className="section-title">合同条款明细</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
          columns={[
            { title: '序号', width: 60, render: (_, __, i) => i + 1 },
            { title: '条款名称', dataIndex: 'name', width: 150 },
            { title: '条款内容', dataIndex: 'content', ellipsis: true },
          ]}
          dataSource={data.contractTerms || []}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />
      </Card>
    </>
  );
}