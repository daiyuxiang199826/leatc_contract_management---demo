import { Card, Tag } from 'antd';
import type { GuaranteeNotice } from '../../../types';
import { STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface GuaranteeNoticeDetailProps {
  data: GuaranteeNotice;
}

export default function GuaranteeNoticeDetail({ data }: GuaranteeNoticeDetailProps) {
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
          <div className="label">通知编号</div>
          <div className="value">{data.noticeNo || '-'}</div>
          <div className="label">所属招标项目</div>
          <div className="value">{data.biddingDocumentName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">担保办理单位</div>
          <div className="value">{data.unitName || '-'}</div>
          <div className="label">发出日期</div>
          <div className="value">{data.issueDate || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">履约保证金(元)</div>
          <div className="value">{data.depositAmount ? formatAmount(data.depositAmount) : '-'}</div>
          <div className="label">缴纳截止日期</div>
          <div className="value">{data.deadline || '-'}</div>
          <div className="label">缴纳方式</div>
          <div className="value">{data.paymentMethod || '-'}</div>

          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>
          <div className="label">创建人</div>
          <div className="value">{data.createdBy || '-'}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt || '-'}</div>

          <div className="label full">备注</div>
          <div className="value full">{data.remark || '-'}</div>
        </div>
      </Card>
    </>
  );
}