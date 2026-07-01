import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useBiddingEvaluationStore } from '../../../stores/biddingEvaluationStore';
import { EvaluationDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '../../../styles/listPage';
import '../../../styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function EvaluationDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentEvaluation, listLoading, mutationLoading, detailLoading, fetchEvaluationById, removeEvaluation, submitEvaluation, approveEvaluation, rejectEvaluation, withdrawEvaluation } = useBiddingEvaluationStore();
  const { message, modal } = App.useApp();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEvaluationById(id);
    }
  }, [id, fetchEvaluationById]);

  useEffect(() => {
    if (currentEvaluation) {
      setProcessLoading(true);
      fetchProcessData(currentEvaluation.status).then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
    }
  }, [currentEvaluation]);

  const handleDelete = () => {
    modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      onOk: async () => {
        try {
          await removeEvaluation(id!);
          message.success('删除成功');
          navigate('/contract/bidding/evaluation');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  const handleSubmit = async () => {
    try {
      await submitEvaluation(id!);
      message.success('提交审批成功');
    } catch {
      // Store 已设置 error
    }
  };

  const handleApprove = async () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该评标结果吗？',
      onOk: async () => {
        try {
          await approveEvaluation(id!);
          message.success('审批通过成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  const handleReject = async () => {
    modal.confirm({
      title: '确认驳回',
      content: '确定要驳回该评标结果吗？',
      onOk: async () => {
        try {
          await rejectEvaluation(id!);
          message.success('驳回成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  const handleWithdraw = async () => {
    try {
      await withdrawEvaluation(id!);
      message.success('撤回成功');
    } catch {
      // Store 已设置 error
    }
  };

  // 加载中
  if (listLoading || detailLoading || processLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentEvaluation) return <div style={{ padding: 24 }}>数据不存在</div>;

  const canEdit = currentEvaluation.status === 'draft' || currentEvaluation.status === 'rejected';
  const canDelete = currentEvaluation.status === 'draft';
  const canSubmit = currentEvaluation.status === 'draft';
  const canApprove = currentEvaluation.status === 'pending';
  const canReject = currentEvaluation.status === 'pending';
  const canWithdraw = currentEvaluation.status === 'pending';

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '流程表单',
      children: (
        <>
          <EvaluationDetail data={currentEvaluation} />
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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/bidding/evaluation')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>评标结果详情</span>
        </div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/bidding/evaluation/edit/${id}`)}>
              编辑
            </Button>
          )}
          {canSubmit && (
            <Button onClick={handleSubmit} loading={mutationLoading}>
              提交审批
            </Button>
          )}
          {canApprove && (
            <Button type="primary" onClick={handleApprove} loading={mutationLoading}>
              审批通过
            </Button>
          )}
          {canReject && (
            <Button danger onClick={handleReject} loading={mutationLoading}>
              驳回
            </Button>
          )}
          {canWithdraw && (
            <Button onClick={handleWithdraw} loading={mutationLoading}>
              撤回
            </Button>
          )}
          {canDelete && (
            <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
              删除
            </Button>
          )}
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs defaultActiveKey="form" items={tabItems} />
      </div>
    </div>
  );
}