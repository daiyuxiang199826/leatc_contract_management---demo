import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card, Popconfirm } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useReceiptPlanStore } from '@/stores/receiptPlanStore';
import { ReceiptPlanDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function ReceiptPlanDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentPlan, listLoading, mutationLoading, fetchReceiptPlanById, removeReceiptPlan, submitPlan, approvePlan } = useReceiptPlanStore();
  const { message, modal } = App.useApp();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchReceiptPlanById(id);
    }
  }, [id, fetchReceiptPlanById]);

  useEffect(() => {
    if (currentPlan) {
      setProcessLoading(true);
      fetchProcessData(currentPlan.status).then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
    }
  }, [currentPlan]);

  const handleDelete = async () => {
    if (!id) return;
    try {
      await removeReceiptPlan(id);
      message.success('删除成功');
      navigate('/contract/receipt/plan');
    } catch {
      // 错误已在 store 中处理
    }
  };

  const handleSubmit = async () => {
    if (!id) return;
    try {
      await submitPlan(id);
      message.success('提交审批成功');
    } catch {
      // 错误已在 store 中处理
    }
  };

  const handleApprove = () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该收款计划吗？',
      onOk: async () => {
        try {
          await approvePlan(id!);
          message.success('审批通过成功');
        } catch {
          // 错误已在 store 中处理
        }
      },
    });
  };

  if (listLoading || processLoading) {
    return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  }
  if (!currentPlan) {
    return <div style={{ padding: 24 }}>数据不存在</div>;
  }

  const canEdit = currentPlan.status === 'draft' || currentPlan.status === 'rejected';
  const canDelete = currentPlan.status === 'draft';
  const canSubmit = currentPlan.status === 'draft';
  const canApprove = currentPlan.status === 'pending';

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '流程表单',
      children: (
        <>
          <ReceiptPlanDetail data={currentPlan} />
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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/receipt/plan')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>收款计划详情</span>
        </div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/receipt/plan/edit/${id}`)}>
              编辑
            </Button>
          )}
          {canSubmit && (
            <Button icon={<CheckCircleOutlined />} onClick={handleSubmit} loading={mutationLoading}>
              提交审批
            </Button>
          )}
          {canApprove && (
            <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleApprove} loading={mutationLoading}>
              审批通过
            </Button>
          )}
          {canDelete && (
            <Popconfirm
              title="确认删除"
              description="删除后无法恢复，确定要删除该收款计划吗？"
              onConfirm={handleDelete}
              okText="确认"
              cancelText="取消"
              okButtonProps={{ danger: true }}
            >
              <Button danger icon={<DeleteOutlined />}>删除</Button>
            </Popconfirm>
          )}
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs items={tabItems} />
      </div>
    </div>
  );
}