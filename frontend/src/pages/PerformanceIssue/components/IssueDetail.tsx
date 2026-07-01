import { Card, Tag } from 'antd';
import type { PerformanceIssue } from '@/types';
import {
  ISSUE_TYPE_COLOR,
  ISSUE_SEVERITY_COLOR,
  ISSUE_STATUS_COLOR,
  ISSUE_STATUS_MAP,
  RESPONSIBILITY_COLOR,
  PROCESS_RESULT_COLOR,
} from '../shared/constants';
import { detailGridStyle } from '@/styles/listPage';

interface IssueDetailProps {
  data: PerformanceIssue;
}

export default function IssueDetail({ data }: IssueDetailProps) {
  const formatAmount = (amount?: number) => {
    if (!amount) return '-';
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const cardBodyStyle = { padding: 0 };

  return (
    <>
      {/* 问题基本信息 */}
      <Card
        title={<span className="section-title">问题基本信息</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: cardBodyStyle }}
      >
        <div className="detail-grid" style={detailGridStyle}>
          <div className="label">问题编号</div>
          <div className="value">{data.issueNo}</div>
          <div className="label">问题状态</div>
          <div className="value">
            <Tag color={ISSUE_STATUS_COLOR[data.status]}>{ISSUE_STATUS_MAP[data.status]}</Tag>
          </div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">关联合同编号</div>
          <div className="value">{data.contractNo}</div>
          <div className="label">关联合同名称</div>
          <div className="value">{data.contractName}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">问题类型</div>
          <div className="value">
            <Tag color={ISSUE_TYPE_COLOR[data.issueType]}>{data.issueType}</Tag>
          </div>
          <div className="label">问题标题</div>
          <div className="value">{data.issueTitle}</div>
          <div className="label">发生日期</div>
          <div className="value">{data.issueDate}</div>

          <div className="label">问题严重程度</div>
          <div className="value">
            <Tag color={ISSUE_SEVERITY_COLOR[data.severity]}>{data.severity}</Tag>
          </div>
          <div className="label">责任方</div>
          <div className="value">
            <Tag color={RESPONSIBILITY_COLOR[data.responsibility]}>{data.responsibility}</Tag>
          </div>
          <div className="label">预计影响金额（元）</div>
          <div className="value">{formatAmount(data.estimatedImpact)}</div>

          <div className="label">创建人</div>
          <div className="value">{data.createdBy}</div>
          <div className="label">创建时间</div>
          <div className="value">{data.createdAt}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label full">问题描述</div>
          <div className="value full">{data.description || '-'}</div>
        </div>
      </Card>

      {/* 问题处理信息 */}
      <Card
        title={<span className="section-title">问题处理信息</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: cardBodyStyle }}
      >
        <div className="detail-grid" style={detailGridStyle}>
          <div className="label">处理人</div>
          <div className="value">{data.handler || '-'}</div>
          <div className="label">处理截止日期</div>
          <div className="value">{data.deadline || '-'}</div>
          <div className="label">实际完成日期</div>
          <div className="value">{data.actualDate || '-'}</div>

          <div className="label">处理结果</div>
          <div className="value">
            {data.processResult ? (
              <Tag color={PROCESS_RESULT_COLOR[data.processResult]}>{data.processResult}</Tag>
            ) : '-'}
          </div>
          <div className="label"></div>
          <div className="value"></div>
          <div className="label"></div>
          <div className="value"></div>

          {data.solution && (
            <>
              <div className="label full">处理方案</div>
              <div className="value full">{data.solution}</div>
            </>
          )}

          {data.processRemark && (
            <>
              <div className="label full">处理说明</div>
              <div className="value full">{data.processRemark}</div>
            </>
          )}

          {!data.solution && !data.processRemark && (
            <>
              <div className="label full">处理方案</div>
              <div className="value full">-</div>
            </>
          )}
        </div>
      </Card>
    </>
  );
}