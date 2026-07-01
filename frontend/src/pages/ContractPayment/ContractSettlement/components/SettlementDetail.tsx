import { Card, Tag } from 'antd';
import type { ContractSettlement } from '../../../types';
import { STATUS_MAP, PRICE_TYPE_MAP } from '../shared/constants';
import { detailGridStyle } from '../../../../styles/listPage';

interface SettlementDetailProps {
  data: ContractSettlement;
}

export default function SettlementDetail({ data }: SettlementDetailProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusInfo = STATUS_MAP[data.status];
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
          <div className="label">结算编号</div>
          <div className="value">{data.settlementNo}</div>
          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={statusInfo?.color}>{statusInfo?.label || data.status}</Tag>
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

          <div className="label">累计已付款金额（元）</div>
          <div className="value">{formatAmount(data.accumulatedPaidAmount)}</div>
          <div className="label">结算金额（元）</div>
          <div className="value" style={{ fontWeight: 500, color: '#1890ff' }}>{formatAmount(data.settlementAmount)}</div>
          <div className="label">结算日期</div>
          <div className="value">{data.settlementDate}</div>

          <div className="label">结算说明</div>
          <div className="value">{data.settlementDescription}</div>
          <div className="label">备注</div>
          <div className="value">{data.remark || '-'}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">创建人</div>
          <div className="value">{data.createdBy}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt}</div>
          <div className="label"></div>
          <div className="value"></div>
        </div>
      </Card>
    </>
  );
}
