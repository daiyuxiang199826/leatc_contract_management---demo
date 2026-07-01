import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useBiddingDepositRefundStore } from '../../../stores/biddingDepositRefundStore';
import { DepositRefundDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '../../../styles/listPage';
import '../../../styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function DepositRefundDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { biddingDepositRefunds, listLoading, fetchBiddingDepositRefunds } = useBiddingDepositRefundStore();
  const { message, modal } = App.useApp();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    fetchBiddingDepositRefunds();
  }, [fetchBiddingDepositRefunds]);

  // 从列表中查找当前项
  const currentRefund = biddingDepositRefunds.find(item => item.id === id);

  useEffect(() => {
    if (currentRefund) {
      setProcessLoading(true);
      // 投标保证金退还使用 'completed' 状态作为流程参考
      fetchProcessData('completed').then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
    }
  }, [currentRefund]);

  // 加载中
  if (listLoading || processLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentRefund) return <div style={{ padding: 24 }}>数据不存在</div>;

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '流程表单',
      children: (
        <>
          <DepositRefundDetail data={currentRefund} />
          <Card title="流转意见" size="small" style={{ marginBottom: 12 }}>
            <FlowComments comments={flowComments} />
          </Card>
        </>
      ),
    },
    {
      key: 'diagram',
      label: '流程图',
      children: <ProcessDiagram nodes={processNodes} />,
    },
    {
      key: 'log',
      label: '操作记录',
      children: <OperationLog records={processRecords} />,
    },
  ];

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/bidding/deposit-refund')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>投标保证金退还详情</span>
        </div>
        <Space>
          {/* 投标保证金退还模块暂无编辑、删除、审批等操作按钮 */}
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs defaultActiveKey="form" items={tabItems} />
      </div>
    </div>
  );
}