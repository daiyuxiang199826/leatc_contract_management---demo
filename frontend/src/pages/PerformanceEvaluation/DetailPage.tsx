import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card, Popconfirm } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { usePerformanceEvaluationStore } from '@/stores/performanceEvaluationStore';
import { EvaluationDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function PerformanceEvaluationDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message, modal } = App.useApp();
  const { currentEvaluation, listLoading, mutationLoading, fetchEvaluationDetail, removeEvaluation, submitEvaluationAction, approveEvaluationAction } = usePerformanceEvaluationStore();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEvaluationDetail(id);
    }
  }, [id, fetchEvaluationDetail]);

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

  // 编辑
  const handleEdit = () => {
    if (currentEvaluation && (currentEvaluation.status === 'draft' || currentEvaluation.status === 'rejected')) {
      navigate(`/contract/performance/evaluation/edit/${id}`);
    } else {
      message.warning('只有草稿或已驳回状态的评价可编辑');
    }
  };

  // 删除
  const handleDelete = () => {
    if (!currentEvaluation) return;
    if (currentEvaluation.status !== 'draft') {
      message.warning('只有草稿状态的评价可删除');
      return;
    }
    modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      onOk: async () => {
        try {
          await removeEvaluation(currentEvaluation.id);
          message.success('删除成功');
          navigate('/contract/performance/evaluation');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  // 提交审批
  const handleSubmit = async () => {
    if (!id) return;
    try {
      await submitEvaluationAction(id);
      message.success('提交审批成功');
    } catch {
      // 错误已在 store 中处理
    }
  };

  // 审批通过
  const handleApprove = () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该履约评价吗？',
      onOk: async () => {
        try {
          await approveEvaluationAction(id!);
          message.success('审批通过成功');
        } catch {
          // 错误已在 store 中处理
        }
      },
    });
  };

  // 加载中
  if (listLoading || processLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentEvaluation) return <div style={{ padding: 24 }}>数据不存在</div>;

  const canEdit = currentEvaluation.status === 'draft' || currentEvaluation.status === 'rejected';
  const canDelete = currentEvaluation.status === 'draft';
  const canSubmit = currentEvaluation.status === 'draft';
  const canApprove = currentEvaluation.status === 'pending';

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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/performance/evaluation')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>履约评价详情</span>
          <span style={{ color: '#999', fontSize: 14 }}>{currentEvaluation.evaluationNo}</span>
        </div>
        <Space>
          {canEdit && (
            <Button icon={<EditOutlined />} onClick={handleEdit}>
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
              description="删除后无法恢复，确定要删除该履约评价吗？"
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