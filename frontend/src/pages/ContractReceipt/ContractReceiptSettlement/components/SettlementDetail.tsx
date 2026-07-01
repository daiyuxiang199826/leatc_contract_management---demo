import { Card, Descriptions, Tag, Table, Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import type { ReceiptSettlement } from '@/types';
import { RECEIPT_SETTLEMENT_STATUS_MAP, UNCOLLECTED_HANDLING_MAP } from '../shared/constants';

interface SettlementDetailProps {
  data: ReceiptSettlement;
}

// 格式化金额
const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

function SettlementDetail({ data }: SettlementDetailProps) {
  const statusItem = RECEIPT_SETTLEMENT_STATUS_MAP[data.status];
  const uncollectedHandlingItem = UNCOLLECTED_HANDLING_MAP[data.uncollectedHandling];

  return (
    <>
      {/* 基本信息 */}
      <Card title={<span className="section-title">基本信息</span>} size="small" style={{ marginBottom: 12 }}>
        <Descriptions column={3} size="small" styles={{ label: { width: 140 } }}>
          <Descriptions.Item label="结算编号">{data.settlementNo}</Descriptions.Item>
          <Descriptions.Item label="单据状态">
            <Tag color={statusItem?.color}>{statusItem?.label}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="结算日期">{data.settlementDate}</Descriptions.Item>
          <Descriptions.Item label="关联合同编号">{data.contractNo}</Descriptions.Item>
          <Descriptions.Item label="关联合同名称">{data.contractName}</Descriptions.Item>
          <Descriptions.Item label="所属项目">{data.projectName || '-'}</Descriptions.Item>
          <Descriptions.Item label="合同签订金额（元）">{formatAmount(data.signAmount)}</Descriptions.Item>
          <Descriptions.Item label="变更后合同金额（元）">{formatAmount(data.changedAmount)}</Descriptions.Item>
          <Descriptions.Item label="已收款金额（元）">{formatAmount(data.receivedAmount)}</Descriptions.Item>
          <Descriptions.Item label="未收款金额（元）">{formatAmount(data.uncollectedAmount)}</Descriptions.Item>
          <Descriptions.Item label="结算金额（元）">{formatAmount(data.settlementAmount)}</Descriptions.Item>
          <Descriptions.Item label="结算差额（元）">{formatAmount(data.settlementDifference)}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 未收款处理 */}
      <Card title={<span className="section-title">未收款处理</span>} size="small" style={{ marginBottom: 12 }}>
        <Descriptions column={2} size="small" styles={{ label: { width: 140 } }}>
          <Descriptions.Item label="未收款处理">
            <Tag color={uncollectedHandlingItem?.color}>{uncollectedHandlingItem?.label}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="未收款处理说明">{data.uncollectedHandlingRemark || '-'}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 结算说明 */}
      <Card title={<span className="section-title">结算说明</span>} size="small" style={{ marginBottom: 12 }}>
        <Descriptions column={1} size="small" styles={{ label: { width: 140 } }}>
          <Descriptions.Item label="结算说明">{data.settlementRemark}</Descriptions.Item>
          <Descriptions.Item label="备注">{data.remark || '-'}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 附件 */}
      <Card title={<span className="section-title">附件</span>} size="small" style={{ marginBottom: 12 }}>
        {data.attachments && data.attachments.length > 0 ? (
          <Table
            columns={[
              { title: '文件名', dataIndex: 'name', key: 'name' },
              { title: '上传时间', dataIndex: 'uploadTime', key: 'uploadTime', width: 180 },
              { title: '上传人', dataIndex: 'uploader', key: 'uploader', width: 120 },
              {
                title: '操作',
                key: 'action',
                width: 80,
                render: () => <Button type="link" icon={<DownloadOutlined />}>下载</Button>,
              },
            ]}
            dataSource={data.attachments.map((a, i) => ({ key: i, name: a, uploadTime: '-', uploader: '-' }))}
            pagination={false}
            size="small"
          />
        ) : (
          <div style={{ color: '#999', textAlign: 'center', padding: '20px 0' }}>暂无附件</div>
        )}
      </Card>

      {/* 其他信息 */}
      <Card title={<span className="section-title">其他信息</span>} size="small">
        <Descriptions column={2} size="small" styles={{ label: { width: 140 } }}>
          <Descriptions.Item label="创建人">{data.createdBy}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{data.createdAt}</Descriptions.Item>
        </Descriptions>
      </Card>
    </>
  );
}

export default SettlementDetail;