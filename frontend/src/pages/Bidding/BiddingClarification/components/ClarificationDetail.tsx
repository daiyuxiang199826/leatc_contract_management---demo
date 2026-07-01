import { Card, Tag } from 'antd';
import type { BiddingClarification } from '../../../types';
import { STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface ClarificationDetailProps {
  data: BiddingClarification;
}

export default function ClarificationDetail({ data }: ClarificationDetailProps) {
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
          <div className="label">文件编号</div>
          <div className="value">{data.documentNo || '-'}</div>
          <div className="label">文件名称</div>
          <div className="value">{data.documentName || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">关联招标文件</div>
          <div className="value">{data.biddingDocumentName || '-'}</div>
          <div className="label">所属项目</div>
          <div className="value">{data.projectName || '-'}</div>
          <div className="label">发布日期</div>
          <div className="value">{data.publishDate || '-'}</div>

          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
          </div>
          <div className="label">创建人</div>
          <div className="value">{data.createdBy || '-'}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt || '-'}</div>

          <div className="label full">答疑补遗内容</div>
          <div className="value full">{data.content || '-'}</div>
        </div>
      </Card>
    </>
  );
}