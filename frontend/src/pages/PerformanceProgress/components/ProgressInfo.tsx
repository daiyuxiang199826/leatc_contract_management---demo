import { Card, Tag, Progress } from 'antd';
import type { PerformanceProgress } from '@/types';
import { PERFORMANCE_STATUS_COLOR, PERFORMANCE_STATUS_MAP } from '../shared/constants';
import { detailGridStyle } from '@/styles/listPage';

interface ProgressInfoProps {
  data: PerformanceProgress;
}

export default function ProgressInfo({ data }: ProgressInfoProps) {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const cardBodyStyle = { padding: 0 };

  return (
    <Card
      title={<span className="section-title">合同基本信息</span>}
      size="small"
      style={{ marginBottom: 12 }}
      styles={{ body: cardBodyStyle }}
    >
      <div className="detail-grid" style={detailGridStyle}>
        <div className="label">合同编号</div>
        <div className="value">{data.contractNo}</div>
        <div className="label">合同名称</div>
        <div className="value">{data.contractName}</div>
        <div className="label">合同类型</div>
        <div className="value">{data.contractType}</div>

        <div className="label">合同金额（元）</div>
        <div className="value">{formatAmount(data.contractAmount)}</div>
        <div className="label">合同开始日期</div>
        <div className="value">{data.startDate}</div>
        <div className="label">合同结束日期</div>
        <div className="value">{data.endDate}</div>

        <div className="label">经办人</div>
        <div className="value">{data.handler}</div>
        <div className="label">履约状态</div>
        <div className="value">
          <Tag color={PERFORMANCE_STATUS_COLOR[data.performanceStatus]}>
            {PERFORMANCE_STATUS_MAP[data.performanceStatus]}
          </Tag>
        </div>
        <div className="label">里程碑完成情况</div>
        <div className="value">{data.milestoneCompleted}/{data.milestoneTotal}</div>

        <div className="label full">履约进度</div>
        <div className="value full">
          <div style={{ marginTop: 8 }}>
            <Progress
              percent={data.progress}
              status={data.progress === 100 ? 'success' : 'active'}
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}