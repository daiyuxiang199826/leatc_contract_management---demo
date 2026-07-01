import { Card, Tag } from 'antd';
import type { AwardNotice } from '../../../types';
import { STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface AwardNoticeDetailProps {
  data: AwardNotice;
}

export default function AwardNoticeDetail({ data }: AwardNoticeDetailProps) {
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
          <div className="label">中标通知编号</div>
          <div className="value">{data.noticeNo || '-'}</div>
          <div className="label">所属招标项目</div>
          <div className="value">{data.biddingDocumentName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">发出日期</div>
          <div className="value">{data.issueDate || '-'}</div>
          <div className="label">中标单位</div>
          <div className="value">{data.winnerName || '-'}</div>
          <div className="label">中标金额(元)</div>
          <div className="value">{data.awardAmount ? formatAmount(data.awardAmount) : '-'}</div>

          <div className="label">要求签约截止日</div>
          <div className="value">{data.signDeadline || '-'}</div>
          <div className="label">创建人</div>
          <div className="value">{data.createdBy || '-'}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt || '-'}</div>

          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>
          <div className="label"></div>
          <div className="value"></div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label full">备注</div>
          <div className="value full">{data.remark || '-'}</div>
        </div>
      </Card>
    </>
  );
}