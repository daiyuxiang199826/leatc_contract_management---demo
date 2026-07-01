import { Card, Tag, Rate } from 'antd';
import type { PerformanceEvaluation } from '@/types';
import { STATUS_MAP, EVALUATION_RESULT_COLOR, RECOMMEND_COLOR } from '../shared/constants';
import { detailGridStyle } from '@/styles/listPage';

interface EvaluationDetailProps {
  data: PerformanceEvaluation;
}

export default function EvaluationDetail({ data }: EvaluationDetailProps) {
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
          <div className="label">评价编号</div>
          <div className="value">{data.evaluationNo}</div>
          <div className="label">单据状态</div>
          <div className="value">
            <Tag color={STATUS_MAP[data.status]?.color}>{STATUS_MAP[data.status]?.label}</Tag>
          </div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">关联合同编号</div>
          <div className="value">{data.contractNo}</div>
          <div className="label">关联合同名称</div>
          <div className="value">{data.contractName}</div>
          <div className="label"></div>
          <div className="value"></div>

          <div className="label">被评价单位</div>
          <div className="value">{data.evaluatedUnit}</div>
          <div className="label">评价时间</div>
          <div className="value">{data.evaluationDate}</div>
          <div className="label">评价人</div>
          <div className="value">{data.evaluator}</div>
        </div>
      </Card>

      {/* 评分信息 */}
      <Card
        title={<span className="section-title">评分信息</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: cardBodyStyle }}
      >
        <div className="detail-grid" style={detailGridStyle}>
          <div className="label">时效性评分</div>
          <div className="value"><Rate disabled value={data.timelinessScore} /></div>
          <div className="label">质量评分</div>
          <div className="value"><Rate disabled value={data.qualityScore} /></div>
          <div className="label">配合度评分</div>
          <div className="value"><Rate disabled value={data.cooperationScore} /></div>

          <div className="label">沟通评分</div>
          <div className="value"><Rate disabled value={data.communicationScore} /></div>
          <div className="label">综合评分</div>
          <div className="value"><Rate disabled value={data.overallScore} allowHalf /></div>
          <div className="label">评价结果</div>
          <div className="value">
            <Tag color={EVALUATION_RESULT_COLOR[data.evaluationResult]}>{data.evaluationResult}</Tag>
          </div>
        </div>
      </Card>

      {/* 评价意见 */}
      <Card
        title={<span className="section-title">评价意见</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: cardBodyStyle }}
      >
        <div className="detail-grid" style={detailGridStyle}>
          <div className="label full">评价说明</div>
          <div className="value full">{data.evaluationRemark || '-'}</div>

          <div className="label full">改进建议</div>
          <div className="value full">{data.improvementSuggestion || '-'}</div>

          <div className="label">推荐继续合作</div>
          <div className="value">
            <Tag color={RECOMMEND_COLOR[data.recommendCooperation]}>{data.recommendCooperation}</Tag>
          </div>
          <div className="label"></div>
          <div className="value"></div>
          <div className="label"></div>
          <div className="value"></div>
        </div>
      </Card>
    </>
  );
}